import { useEffect } from "react";
import { useTaskStore } from "../store/task.store";

export function useTask(taskId: string | undefined) {
  const { currentTask, isLoadingTask, taskError, fetchTask, clearTaskError } =
    useTaskStore();

  useEffect(() => {
    if (taskId) {
      fetchTask(taskId);
    }
  }, [taskId, fetchTask]);

  return {
    task: currentTask,
    isLoading: isLoadingTask,
    error: taskError,
    clearError: clearTaskError,
  };
}
