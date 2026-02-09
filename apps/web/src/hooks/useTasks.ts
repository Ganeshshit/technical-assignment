import { useEffect } from "react";
import { useTaskStore } from "../store/task.store";
import type { CreateTaskInput, UpdateTaskInput } from "../types/task.types";

export function useTasks(columnId?: string) {
  const {
    tasksByColumn,
    isLoadingTasks,
    isCreatingTask,
    isUpdatingTask,
    isDeletingTask,
    taskError,
    searchQuery,
    currentPage,
    sortBy,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    setSearchQuery,
    setCurrentPage,
    setSortBy,
    clearTaskError,
  } = useTaskStore();

  const tasks = columnId ? tasksByColumn[columnId] || [] : [];

  useEffect(() => {
    if (columnId) {
      fetchTasks(columnId, {
        search: searchQuery,
        page: currentPage,
        limit: 20,
        sort: sortBy,
      });
    }
  }, [columnId, searchQuery, currentPage, sortBy, fetchTasks]);

  return {
    tasks,
    isLoading: isLoadingTasks,
    isCreating: isCreatingTask,
    isUpdating: isUpdatingTask,
    isDeleting: isDeletingTask,
    error: taskError,
    searchQuery,
    currentPage,
    sortBy,
    createTask: (data: CreateTaskInput) =>
      columnId ? createTask(columnId, data) : Promise.reject(),
    updateTask,
    deleteTask: (taskId: string) =>
      columnId ? deleteTask(taskId, columnId) : Promise.reject(),
    moveTask,
    setSearchQuery,
    setCurrentPage,
    setSortBy,
    clearError: clearTaskError,
  };
}
