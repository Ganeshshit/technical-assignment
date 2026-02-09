import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { BoardHeader } from "../components/board/BoardHeader";
import { BoardToolbar } from "../components/board/BoardToolbar";
import { ColumnContainer } from "../components/column/ColumnContainer";
import { CreateColumnModal } from "../components/column/CreateColumnModal";
import { CreateTaskModal } from "../components/task/CreateTaskModal";
import { TaskDetailsDrawer } from "../components/task/TaskDetailsDrawer";
import { Loader } from "../components/common/Loader";
import { ErrorState } from "../components/common/ErrorState";
import { EmptyState } from "../components/common/EmptyState";
import { useBoardStore } from "../store/board.store";
import { useTaskStore } from "../store/task.store";
import { useColumns } from "../hooks/useColumns";
import type { Task } from "../types/task.types";
import "./board-detail.css";

export function BoardDetail() {
  const { boardId } = useParams<{ boardId: string }>();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Board state
  const {
    currentBoard,
    columns: boardColumns,
    isLoadingBoard,
    boardError,
    fetchBoard,
    fetchColumns,
    updateBoard,
  } = useBoardStore();

  // Column state
  const {
    createColumn,
    updateColumn,
    deleteColumn,
    isCreating: isCreatingColumn,
  } = useColumns(boardId);

  // Task state
  const {
    tasksByColumn,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    isCreatingTask,
  } = useTaskStore();

  useEffect(() => {
    if (boardId) {
      fetchBoard(boardId);
      fetchColumns(boardId);
    }
  }, [boardId, fetchBoard, fetchColumns]);

  useEffect(() => {
    if (boardColumns.length > 0) {
      boardColumns.forEach((column) => {
        fetchTasks(column.id, { search: searchTerm });
      });
    }
  }, [boardColumns, searchTerm, fetchTasks]);

  const handleAddTask = (columnId: string) => {
    setSelectedColumnId(columnId);
    setIsTaskModalOpen(true);
  };

  const handleCreateTask = async (data: any) => {
    if (!selectedColumnId) return;
    await createTask(selectedColumnId, data);
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsDrawerOpen(true);
  };

  const handleUpdateTask = async (taskId: string, data: any) => {
    await updateTask(taskId, data);
    // Update selected task if it's the one being edited
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask({ ...selectedTask, ...data });
    }
  };

  const handleMoveTask = async (taskId: string, newColumnId: string) => {
    await moveTask(taskId, newColumnId, 0);
    // Update selected task column if it's the one being moved
    if (selectedTask && selectedTask.id === taskId) {
      setSelectedTask({ ...selectedTask, columnId: newColumnId });
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    const task = Object.entries(tasksByColumn).find(([_, tasks]) =>
      tasks.some((t) => t.id === taskId),
    );
    if (task) {
      await deleteTask(taskId, task[0]);
      setIsDrawerOpen(false);
      setSelectedTask(null);
    }
  };

  const handleUpdateBoard = async (name: string) => {
    if (boardId) {
      await updateBoard(boardId, { name });
    }
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedTask(null);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setSelectedColumnId(null);
  };

  if (isLoadingBoard) {
    return (
      <AppLayout>
        <div className="board-loading-container">
          <Loader />
        </div>
      </AppLayout>
    );
  }

  if (boardError || !currentBoard) {
    return (
      <AppLayout>
        <ErrorState
          message={boardError || "Board not found"}
          onRetry={() => boardId && fetchBoard(boardId)}
        />
      </AppLayout>
    );
  }

  // Calculate task statistics
  const totalTasks = Object.values(tasksByColumn).reduce(
    (sum, tasks) => sum + tasks.length,
    0,
  );

  return (
    <AppLayout>
      <div className="board-detail-page">
        <div className="board-detail-header-section">
          <BoardHeader
            board={currentBoard}
            onUpdateBoard={handleUpdateBoard}
            totalTasks={totalTasks}
            totalColumns={boardColumns.length}
          />

          <BoardToolbar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filterPriority={filterPriority}
            onFilterChange={setFilterPriority}
            onAddColumn={() => setIsColumnModalOpen(true)}
          />
        </div>

        <div className="board-detail-content">
          {boardColumns.length === 0 ? (
            <EmptyState
              title="No Columns Yet"
              description="Create your first column to start organizing tasks."
              actionLabel="Create Column"
              onAction={() => setIsColumnModalOpen(true)}
            />
          ) : (
            <ColumnContainer
              columns={boardColumns}
              tasksByColumn={tasksByColumn}
              filterPriority={filterPriority}
              onTaskClick={handleTaskClick}
              onAddTask={handleAddTask}
              onRenameColumn={updateColumn}
              onDeleteColumn={deleteColumn}
            />
          )}
        </div>

        {/* Modals */}
        <CreateColumnModal
          isOpen={isColumnModalOpen}
          onClose={() => setIsColumnModalOpen(false)}
          onSubmit={createColumn}
          isLoading={isCreatingColumn}
        />

        <CreateTaskModal
          isOpen={isTaskModalOpen}
          onClose={handleCloseTaskModal}
          onSubmit={handleCreateTask}
          isLoading={isCreatingTask}
        />

        {/* Drawer */}
        <TaskDetailsDrawer
          isOpen={isDrawerOpen}
          task={selectedTask}
          columns={boardColumns}
          onClose={handleCloseDrawer}
          onUpdate={handleUpdateTask}
          onMove={handleMoveTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </AppLayout>
  );
}
