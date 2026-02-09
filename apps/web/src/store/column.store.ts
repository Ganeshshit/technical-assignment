import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type {
  Column,
  CreateColumnInput,
  UpdateColumnInput,
} from "../types/board.types";
import { columnsApi } from "../api/columns.api";

type ColumnState = {
  isCreatingColumn: boolean;
  isUpdatingColumn: boolean;
  isDeletingColumn: boolean;
  columnError: string | null;
};

type ColumnActions = {
  createColumn: (boardId: string, data: CreateColumnInput) => Promise<Column>;
  updateColumn: (columnId: string, data: UpdateColumnInput) => Promise<Column>;
  deleteColumn: (columnId: string) => Promise<void>;
  clearColumnError: () => void;
};

type ColumnStore = ColumnState & ColumnActions;

const initialState: ColumnState = {
  isCreatingColumn: false,
  isUpdatingColumn: false,
  isDeletingColumn: false,
  columnError: null,
};

export const useColumnStore = create<ColumnStore>()(
  devtools(
    (set) => ({
      ...initialState,

      createColumn: async (boardId: string, data: CreateColumnInput) => {
        set({ isCreatingColumn: true, columnError: null });
        try {
          const newColumn = await columnsApi.createColumn(boardId, data);
          set({ isCreatingColumn: false });
          return newColumn;
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to create column";
          set({ columnError: message, isCreatingColumn: false });
          throw err;
        }
      },

      updateColumn: async (columnId: string, data: UpdateColumnInput) => {
        set({ isUpdatingColumn: true, columnError: null });
        try {
          const updatedColumn = await columnsApi.updateColumn(columnId, data);
          set({ isUpdatingColumn: false });
          return updatedColumn;
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to update column";
          set({ columnError: message, isUpdatingColumn: false });
          throw err;
        }
      },

      deleteColumn: async (columnId: string) => {
        set({ isDeletingColumn: true, columnError: null });
        try {
          await columnsApi.deleteColumn(columnId);
          set({ isDeletingColumn: false });
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : "Failed to delete column";
          set({ columnError: message, isDeletingColumn: false });
          throw err;
        }
      },

      clearColumnError: () => set({ columnError: null }),
    }),
    { name: "ColumnStore" },
  ),
);
