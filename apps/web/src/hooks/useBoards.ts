import { useEffect } from "react";
import { useBoardStore } from "../store/board.store";

export function useBoards() {
  const {
    boards,
    isLoadingBoards,
    boardsError,
    fetchBoards,
    createBoard,
    updateBoard,
    deleteBoard,
    clearBoardsError,
  } = useBoardStore();

  useEffect(() => {
    fetchBoards();
  }, [fetchBoards]);

  return {
    boards,
    isLoading: isLoadingBoards,
    error: boardsError,
    refetch: fetchBoards,
    createBoard,
    updateBoard,
    deleteBoard,
    clearError: clearBoardsError,
  };
}
