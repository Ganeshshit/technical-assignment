import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  PaginatedTasks,
  TasksQuery,
} from "../types/task.types";
import { tasksApi } from "../api/tasks.api";

type TaskState = {
  // Tasks by column
  tasksByColumn: Record<string, Task[]>;
  paginationByColumn: Record<string, PaginatedTasks["pagination"]>;

  // Current task detail
  currentTask: Task | null;
  isLoadingTask: boolean;

  // Loading states
  isLoadingTasks: boolean;
  isCreatingTask: boolean;
  isUpdatingTask: boolean;
  isDeletingTask: boolean;

  // Error state
  taskError: string | null;

  // Search & filter
  searchQuery: string;
  currentPage: number;
  sortBy: "createdAt" | "priority";
};

type TaskActions = {
  // Fetch tasks
  fetchTasks: (columnId: string, query?: TasksQuery) => Promise<void>;
  fetchTask: (taskId: string) => Promise<void>;

  // CRUD operations
  createTask: (columnId: string, data: CreateTaskInput) => Promise<Task>;
  updateTask: (taskId: string, data: UpdateTaskInput) => Promise<void>;
  deleteTask: (taskId: string, columnId: string) => Promise<void>;
  moveTask: (
    taskId: string,
    newColumnId: string,
    position: number,
  ) => Promise<void>;

  // Search & filter
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  setSortBy: (sort: "createdAt" | "priority") => void;

  // Optimistic updates
  optimisticallyMoveTask: (
    taskId: string,
    fromColumnId: string,
    toColumnId: string,
  ) => void;
  revertOptimisticMove: (taskId: string, originalColumnId: string) => void;

  // Clear actions
  clearTaskError: () => void;
  clearTasksByColumn: (columnId: string) => void;
  resetTaskState: () => void;
};

type TaskStore = TaskState & TaskActions;

const initialState: TaskState = {
  tasksByColumn: {},
  paginationByColumn: {},
  currentTask: null,
  isLoadingTask: false,
  isLoadingTasks: false,
  isCreatingTask: false,
  isUpdatingTask: false,
  isDeletingTask: false,
  taskError: null,
  searchQuery: "",
  currentPage: 1,
  sortBy: "createdAt",
};

export const useTaskStore = create<TaskStore>()(
  devtools(
    (set, get) => ({
      ...initialState,

      // Fetch tasks for a column
      fetchTasks: async (columnId: string, query?: TasksQuery) => {
        set({ isLoadingTasks: true, taskError: null });
        try {
          const result = await tasksApi.getColumnTasks(columnId, query);
          set((state) => ({
            tasksByColumn: {
              ...state.tasksByColumn,
              [columnId]: result.data,
            },
            paginationByColumn: {
              ...state.paginationByColumn,
              [columnId]: result.pagination,
            },
            isLoadingTasks: false,
          }));
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to fetch tasks";
          set({
            taskError: message,
            isLoadingTasks: false,
          });
          throw err;
        }
      },

      // Fetch single task
      fetchTask: async (taskId: string) => {
        set({ isLoadingTask: true, taskError: null });
        try {
          const task = await tasksApi.getTask(taskId);
          set({
            currentTask: task,
            isLoadingTask: false,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to fetch task";
          set({
            taskError: message,
            isLoadingTask: false,
          });
          throw err;
        }
      },

      // Create task
      createTask: async (columnId: string, data: CreateTaskInput) => {
        set({ isCreatingTask: true, taskError: null });
        try {
          const newTask = await tasksApi.createTask(columnId, data);
          set((state) => ({
            tasksByColumn: {
              ...state.tasksByColumn,
              [columnId]: [...(state.tasksByColumn[columnId] || []), newTask],
            },
            isCreatingTask: false,
          }));
          return newTask;
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to create task";
          set({
            taskError: message,
            isCreatingTask: false,
          });
          throw err;
        }
      },

      // Update task
      updateTask: async (taskId: string, data: UpdateTaskInput) => {
        set({ isUpdatingTask: true, taskError: null });
        try {
          const updatedTask = await tasksApi.updateTask(taskId, data);
          set((state) => {
            const newTasksByColumn = { ...state.tasksByColumn };

            // Update task in all columns
            Object.keys(newTasksByColumn).forEach((columnId) => {
              newTasksByColumn[columnId] = newTasksByColumn[columnId].map(
                (task) => (task.id === taskId ? updatedTask : task),
              );
            });

            return {
              tasksByColumn: newTasksByColumn,
              currentTask:
                state.currentTask?.id === taskId
                  ? updatedTask
                  : state.currentTask,
              isUpdatingTask: false,
            };
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to update task";
          set({
            taskError: message,
            isUpdatingTask: false,
          });
          throw err;
        }
      },

      // Delete task
      deleteTask: async (taskId: string, columnId: string) => {
        set({ isDeletingTask: true, taskError: null });
        try {
          await tasksApi.deleteTask(taskId);
          set((state) => ({
            tasksByColumn: {
              ...state.tasksByColumn,
              [columnId]:
                state.tasksByColumn[columnId]?.filter((t) => t.id !== taskId) ||
                [],
            },
            currentTask:
              state.currentTask?.id === taskId ? null : state.currentTask,
            isDeletingTask: false,
          }));
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to delete task";
          set({
            taskError: message,
            isDeletingTask: false,
          });
          throw err;
        }
      },

      // Move task between columns
      moveTask: async (
        taskId: string,
        newColumnId: string,
        position: number,
      ) => {
        const state = get();
        let oldColumnId: string | undefined;
        let movedTask: Task | undefined;

        // Find the task and its current column
        for (const [columnId, tasks] of Object.entries(state.tasksByColumn)) {
          const task = tasks.find((t) => t.id === taskId);
          if (task) {
            oldColumnId = columnId;
            movedTask = task;
            break;
          }
        }

        if (!oldColumnId || !movedTask) return;

        // Optimistic update
        get().optimisticallyMoveTask(taskId, oldColumnId, newColumnId);

        try {
          await tasksApi.updateTask(taskId, {
            columnId: newColumnId,
            position,
          });
        } catch (err: unknown) {
          // Revert on error
          get().revertOptimisticMove(taskId, oldColumnId);
          const message =
            err instanceof Error ? err.message : "Failed to move task";
          set({ taskError: message });
          throw err;
        }
      },

      // Optimistic move
      optimisticallyMoveTask: (
        taskId: string,
        fromColumnId: string,
        toColumnId: string,
      ) => {
        set((state) => {
          const task = state.tasksByColumn[fromColumnId]?.find(
            (t) => t.id === taskId,
          );
          if (!task) return state;

          return {
            tasksByColumn: {
              ...state.tasksByColumn,
              [fromColumnId]: state.tasksByColumn[fromColumnId].filter(
                (t) => t.id !== taskId,
              ),
              [toColumnId]: [
                ...(state.tasksByColumn[toColumnId] || []),
                { ...task, columnId: toColumnId },
              ],
            },
          };
        });
      },

      // Revert optimistic move
      revertOptimisticMove: (taskId: string, originalColumnId: string) => {
        set((state) => {
          let task: Task | undefined;
          const newTasksByColumn = { ...state.tasksByColumn };

          // Find and remove task from current column
          for (const [columnId, tasks] of Object.entries(newTasksByColumn)) {
            const index = tasks.findIndex((t) => t.id === taskId);
            if (index !== -1) {
              task = tasks[index];
              newTasksByColumn[columnId] = tasks.filter((t) => t.id !== taskId);
              break;
            }
          }

          // Put it back in original column
          if (task) {
            newTasksByColumn[originalColumnId] = [
              ...(newTasksByColumn[originalColumnId] || []),
              { ...task, columnId: originalColumnId },
            ];
          }

          return { tasksByColumn: newTasksByColumn };
        });
      },

      // Search & filter
      setSearchQuery: (query: string) =>
        set({ searchQuery: query, currentPage: 1 }),
      setCurrentPage: (page: number) => set({ currentPage: page }),
      setSortBy: (sort: "createdAt" | "priority") => set({ sortBy: sort }),

      // Clear actions
      clearTaskError: () => set({ taskError: null }),
      clearTasksByColumn: (columnId: string) =>
        set((state) => {
          const newTasksByColumn = { ...state.tasksByColumn };
          delete newTasksByColumn[columnId];
          return { tasksByColumn: newTasksByColumn };
        }),
      resetTaskState: () => set(initialState),
    }),
    { name: "TaskStore" },
  ),
);
