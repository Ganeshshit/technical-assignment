import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Comment, CreateCommentInput } from "../types/task.types";
import { commentsApi } from "../api/comments.api";

type CommentState = {
  commentsByTask: Record<string, Comment[]>;
  isLoadingComments: boolean;
  isCreatingComment: boolean;
  isDeletingComment: boolean;
  commentError: string | null;
};

type CommentActions = {
  fetchComments: (taskId: string) => Promise<void>;
  createComment: (taskId: string, data: CreateCommentInput) => Promise<void>;
  deleteComment: (commentId: string, taskId: string) => Promise<void>;
  clearCommentError: () => void;
  clearCommentsByTask: (taskId: string) => void;
};

type CommentStore = CommentState & CommentActions;

const initialState: CommentState = {
  commentsByTask: {},
  isLoadingComments: false,
  isCreatingComment: false,
  isDeletingComment: false,
  commentError: null,
};

export const useCommentStore = create<CommentStore>()(
  devtools(
    (set) => ({
      ...initialState,

      fetchComments: async (taskId: string) => {
        set({ isLoadingComments: true, commentError: null });
        try {
          const comments = await commentsApi.getTaskComments(taskId);
          set((state) => ({
            commentsByTask: {
              ...state.commentsByTask,
              [taskId]: comments,
            },
            isLoadingComments: false,
          }));
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to fetch comments";
          set({ commentError: message, isLoadingComments: false });
          throw err;
        }
      },

      createComment: async (taskId: string, data: CreateCommentInput) => {
        set({ isCreatingComment: true, commentError: null });
        try {
          const newComment = await commentsApi.createComment(taskId, data);
          set((state) => ({
            commentsByTask: {
              ...state.commentsByTask,
              [taskId]: [...(state.commentsByTask[taskId] || []), newComment],
            },
            isCreatingComment: false,
          }));
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to create comment";
          set({ commentError: message, isCreatingComment: false });
          throw err;
        }
      },

      deleteComment: async (commentId: string, taskId: string) => {
        set({ isDeletingComment: true, commentError: null });
        try {
          await commentsApi.deleteComment(commentId);
          set((state) => ({
            commentsByTask: {
              ...state.commentsByTask,
              [taskId]:
                state.commentsByTask[taskId]?.filter(
                  (c) => c.id !== commentId,
                ) || [],
            },
            isDeletingComment: false,
          }));
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to delete comment";
          set({ commentError: message, isDeletingComment: false });
          throw err;
        }
      },

      clearCommentError: () => set({ commentError: null }),
      clearCommentsByTask: (taskId: string) =>
        set((state) => {
          const newCommentsByTask = { ...state.commentsByTask };
          delete newCommentsByTask[taskId];
          return { commentsByTask: newCommentsByTask };
        }),
    }),
    { name: "CommentStore" },
  ),
);
