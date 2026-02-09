import { useEffect } from "react";
import { useBoardStore } from "../store/board.store";

export function useBoard(boardId: string | undefined) {
  const {
    currentBoard,
    columns,
    isLoadingBoard,
    boardError,
    fetchBoard,
    fetchColumns,
    clearBoardError,
  } = useBoardStore();

  useEffect(() => {
    if (boardId) {
      fetchBoard(boardId);
      fetchColumns(boardId);
    }
  }, [boardId, fetchBoard, fetchColumns]);

  return {
    board: currentBoard,
    columns,
    isLoading: isLoadingBoard,
    error: boardError,
    clearError: clearBoardError,
  };
}
