import { useEffect } from "react";
import { useCommentStore } from "../store/comment.store";

export function useComments(taskId: string | undefined) {
  const {
    commentsByTask,
    isLoadingComments,
    isCreatingComment,
    commentError,
    fetchComments,
    createComment,
    deleteComment,
    clearCommentError,
  } = useCommentStore();

  const comments = taskId ? commentsByTask[taskId] || [] : [];

  useEffect(() => {
    if (taskId) {
      fetchComments(taskId);
    }
  }, [taskId, fetchComments]);

  return {
    comments,
    isLoading: isLoadingComments,
    isCreating: isCreatingComment,
    error: commentError,
    createComment: (content: string) =>
      taskId ? createComment(taskId, { content }) : Promise.reject(),
    deleteComment: (commentId: string) =>
      taskId ? deleteComment(commentId, taskId) : Promise.reject(),
    clearError: clearCommentError,
  };
}
