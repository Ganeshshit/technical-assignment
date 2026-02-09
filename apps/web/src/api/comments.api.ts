import { BaseApi } from "./base.api";
import type { Comment, CreateCommentInput } from "../types/task.types";

class CommentsApi extends BaseApi {
  async getTaskComments(taskId: string): Promise<Comment[]> {
    return this.request<Comment[]>(`/tasks/${taskId}/comments`);
  }

  async createComment(
    taskId: string,
    data: CreateCommentInput,
  ): Promise<Comment> {
    return this.request<Comment>(`/tasks/${taskId}/comments`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async deleteComment(commentId: string): Promise<void> {
    return this.request<void>(`/comments/${commentId}`, {
      method: "DELETE",
    });
  }
}

export const commentsApi = new CommentsApi();
