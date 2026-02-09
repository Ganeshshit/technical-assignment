import { BaseApi } from "./base.api";
import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  TasksQuery,
  PaginatedTasks,
} from "../types/task.types";

class TasksApi extends BaseApi {
  async getColumnTasks(
    columnId: string,
    query?: TasksQuery,
  ): Promise<PaginatedTasks> {
    const params = new URLSearchParams();
    if (query?.search) params.append("search", query.search);
    if (query?.page) params.append("page", query.page.toString());
    if (query?.limit) params.append("limit", query.limit.toString());
    if (query?.sort) params.append("sort", query.sort);

    const queryString = params.toString();
    const endpoint = `/columns/${columnId}/tasks${queryString ? `?${queryString}` : ""}`;

    return this.request<PaginatedTasks>(endpoint);
  }

  async getTask(taskId: string): Promise<Task> {
    return this.request<Task>(`/tasks/${taskId}`);
  }

  async createTask(columnId: string, data: CreateTaskInput): Promise<Task> {
    return this.request<Task>(`/columns/${columnId}/tasks`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateTask(taskId: string, data: UpdateTaskInput): Promise<Task> {
    return this.request<Task>(`/tasks/${taskId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteTask(taskId: string): Promise<void> {
    return this.request<void>(`/tasks/${taskId}`, {
      method: "DELETE",
    });
  }
}

export const tasksApi = new TasksApi();
