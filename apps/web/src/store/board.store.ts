import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Board, CreateBoardInput } from "../types/board.types";
import type { Column } from "../types/board.types";
import { boardsApi } from "../api/boards.api";

type BoardState = {
  // Boards list
  boards: Board[];
  isLoadingBoards: boolean;
  boardsError: string | null;

  // Current board detail
  currentBoard: Board | null;
  columns: Column[];
  isLoadingBoard: boolean;
  boardError: string | null;

  // UI state
  selectedBoardId: string | null;
};

type BoardActions = {
  // Boards list actions
  fetchBoards: () => Promise<void>;
  createBoard: (data: CreateBoardInput) => Promise<Board>;
  updateBoard: (
    boardId: string,
    data: Partial<CreateBoardInput>,
  ) => Promise<void>;
  deleteBoard: (boardId: string) => Promise<void>;

  // Board detail actions
  fetchBoard: (boardId: string) => Promise<void>;
  fetchColumns: (boardId: string) => Promise<void>;
  setSelectedBoard: (boardId: string | null) => void;

  // Clear actions
  clearBoardError: () => void;
  clearBoardsError: () => void;
  resetBoardState: () => void;
};

type BoardStore = BoardState & BoardActions;

const initialState: BoardState = {
  boards: [],
  isLoadingBoards: false,
  boardsError: null,
  currentBoard: null,
  columns: [],
  isLoadingBoard: false,
  boardError: null,
  selectedBoardId: null,
};

export const useBoardStore = create<BoardStore>()(
  devtools(
    (set, get) => ({
      ...initialState,

      // Fetch all boards
      fetchBoards: async () => {
        set({ isLoadingBoards: true, boardsError: null });
        try {
          const boards = await boardsApi.getBoards();
          set({
            boards,
            isLoadingBoards: false,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to fetch boards";
          set({
            boardsError: message,
            isLoadingBoards: false,
            boards: [],
          });
          throw err;
        }
      },

      // Create board
      createBoard: async (data: CreateBoardInput) => {
        set({ isLoadingBoards: true, boardsError: null });
        try {
          const newBoard = await boardsApi.createBoard(data);
          set((state) => ({
            boards: [newBoard, ...state.boards],
            isLoadingBoards: false,
          }));
          return newBoard;
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to create board";
          set({
            boardsError: message,
            isLoadingBoards: false,
          });
          throw err;
        }
      },

      // Update board
      updateBoard: async (boardId: string, data: Partial<CreateBoardInput>) => {
        try {
          const updatedBoard = await boardsApi.updateBoard(boardId, data);
          set((state) => ({
            boards: state.boards.map((b) =>
              b.id === boardId ? updatedBoard : b,
            ),
            currentBoard:
              state.currentBoard?.id === boardId
                ? updatedBoard
                : state.currentBoard,
          }));
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to update board";
          set({ boardsError: message });
          throw err;
        }
      },

      // Delete board
      deleteBoard: async (boardId: string) => {
        try {
          await boardsApi.deleteBoard(boardId);
          set((state) => ({
            boards: state.boards.filter((b) => b.id !== boardId),
            currentBoard:
              state.currentBoard?.id === boardId ? null : state.currentBoard,
            selectedBoardId:
              state.selectedBoardId === boardId ? null : state.selectedBoardId,
          }));
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to delete board";
          set({ boardsError: message });
          throw err;
        }
      },

      // Fetch single board
      fetchBoard: async (boardId: string) => {
        set({ isLoadingBoard: true, boardError: null });
        try {
          const board = await boardsApi.getBoard(boardId);
          set({
            currentBoard: board,
            selectedBoardId: boardId,
            isLoadingBoard: false,
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to fetch board";
          set({
            boardError: message,
            isLoadingBoard: false,
            currentBoard: null,
          });
          throw err;
        }
      },

      // Fetch board columns
      fetchColumns: async (boardId: string) => {
        try {
          const columns = await boardsApi.getBoardColumns(boardId);
          set({ columns });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to fetch columns";
          set({ boardError: message });
          throw err;
        }
      },

      // Set selected board
      setSelectedBoard: (boardId: string | null) => {
        set({ selectedBoardId: boardId });
      },

      // Clear errors
      clearBoardError: () => set({ boardError: null }),
      clearBoardsError: () => set({ boardsError: null }),

      // Reset state
      resetBoardState: () => set(initialState),
    }),
    { name: "BoardStore" },
  ),
);
