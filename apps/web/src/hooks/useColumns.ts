import { useColumnStore } from "../store/column.store";
import { useBoardStore } from "../store/board.store";

export function useColumns(boardId: string | undefined) {
  const {
    createColumn: createColumnAction,
    updateColumn,
    deleteColumn,
    isCreatingColumn,
    isUpdatingColumn,
    isDeletingColumn,
    columnError,
    clearColumnError,
  } = useColumnStore();

  const { columns, fetchColumns } = useBoardStore();

  const createColumn = async (name: string) => {
    if (!boardId) return;
    const newColumn = await createColumnAction(boardId, { name });
    await fetchColumns(boardId);
    return newColumn;
  };

  const handleUpdateColumn = async (columnId: string, name: string) => {
    await updateColumn(columnId, { name });
    if (boardId) await fetchColumns(boardId);
  };

  const handleDeleteColumn = async (columnId: string) => {
    await deleteColumn(columnId);
    if (boardId) await fetchColumns(boardId);
  };

  return {
    columns,
    isCreating: isCreatingColumn,
    isUpdating: isUpdatingColumn,
    isDeleting: isDeletingColumn,
    error: columnError,
    createColumn,
    updateColumn: handleUpdateColumn,
    deleteColumn: handleDeleteColumn,
    clearError: clearColumnError,
  };
}
