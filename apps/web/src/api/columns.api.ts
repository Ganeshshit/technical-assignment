import { BaseApi } from "./base.api";
import type {
  Column,
  CreateColumnInput,
  UpdateColumnInput,
} from "../types/board.types";

class ColumnsApi extends BaseApi {
  async createColumn(
    boardId: string,
    data: CreateColumnInput,
  ): Promise<Column> {
    return this.request<Column>(`/boards/${boardId}/columns`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateColumn(
    columnId: string,
    data: UpdateColumnInput,
  ): Promise<Column> {
    return this.request<Column>(`/columns/${columnId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteColumn(columnId: string): Promise<void> {
    return this.request<void>(`/columns/${columnId}`, {
      method: "DELETE",
    });
  }
}

export const columnsApi = new ColumnsApi();
