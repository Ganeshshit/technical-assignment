import { MoveRight } from "lucide-react";
import type { Column } from "../../types/board.types";
import "./move-task-dropdown.css";

interface MoveTaskDropdownProps {
  columns: Column[];
  currentColumnId: string;
  onMove: (columnId: string) => void;
}

export function MoveTaskDropdown({
  columns,
  currentColumnId,
  onMove,
}: MoveTaskDropdownProps) {
  const currentColumn = columns.find((col) => col.id === currentColumnId);

  return (
    <div className="move-task-group">
      <label htmlFor="move-task" className="move-task-label">
        <MoveRight size={16} />
        Move to Column
      </label>

      <div className="move-task-select-wrapper">
        <select
          id="move-task"
          value={currentColumnId}
          onChange={(e) => onMove(e.target.value)}
          className="move-task-select"
        >
          {columns.map((column) => (
            <option
              key={column.id}
              value={column.id}
              disabled={column.id === currentColumnId}
            >
              {column.name} {column.id === currentColumnId ? "(current)" : ""}
            </option>
          ))}
        </select>
      </div>

      {currentColumn && (
        <p className="move-task-hint">
          Currently in: <strong>{currentColumn.name}</strong>
        </p>
      )}
    </div>
  );
}
