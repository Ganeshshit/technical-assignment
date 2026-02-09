import { BaseApi } from "./base.api";
import type { Board, CreateBoardInput } from "../types/board.types";

class BoardsApi extends BaseApi {
  async getBoards(): Promise<Board[]> {
    return this.request<Board[]>("/boards");
  }

  async getBoard(boardId: string): Promise<Board> {
    return this.request<Board>(`/boards/${boardId}`);
  }

  async createBoard(data: CreateBoardInput): Promise<Board> {
    return this.request<Board>("/boards", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateBoard(
    boardId: string,
    data: Partial<CreateBoardInput>,
  ): Promise<Board> {
    return this.request<Board>(`/boards/${boardId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteBoard(boardId: string): Promise<void> {
    return this.request<void>(`/boards/${boardId}`, {
      method: "DELETE",
    });
  }

  async getBoardColumns(boardId: string) {
    return this.request(`/boards/${boardId}/columns`);
  }
}

export const boardsApi = new BoardsApi();
