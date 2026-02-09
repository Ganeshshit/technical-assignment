import { Column } from "./Column";
import type { Column as ColumnType } from "../../types/board.types";
import type { Task } from "../../types/task.types";
import "./column-container.css";

interface ColumnContainerProps {
  columns: ColumnType[];
  tasksByColumn: Record<string, Task[]>;
  filterPriority: string;
  onTaskClick: (task: Task) => void;
  onAddTask: (columnId: string) => void;
  onRenameColumn: (columnId: string, newName: string) => void;
  onDeleteColumn: (columnId: string) => void;
}

export function ColumnContainer({
  columns,
  tasksByColumn,
  filterPriority,
  onTaskClick,
  onAddTask,
  onRenameColumn,
  onDeleteColumn,
}: ColumnContainerProps) {
  // Filter tasks by priority
  const filterTasks = (tasks: Task[]) => {
    if (filterPriority === "all") return tasks;
    return tasks.filter((task) => task.priority === filterPriority);
  };

  return (
    <div className="column-container">
      {columns.map((column) => {
        const allTasks = tasksByColumn[column.id] || [];
        const filteredTasks = filterTasks(allTasks);

        return (
          <Column
            key={column.id}
            column={column}
            tasks={filteredTasks}
            totalTasks={allTasks.length}
            onTaskClick={onTaskClick}
            onAddTask={() => onAddTask(column.id)}
            onRenameColumn={(newName) => onRenameColumn(column.id, newName)}
            onDeleteColumn={() => onDeleteColumn(column.id)}
          />
        );
      })}
    </div>
  );
}
