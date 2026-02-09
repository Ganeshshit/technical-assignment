import { useState } from "react";
import { MoreVertical, Plus, Edit2, Trash2, GripVertical } from "lucide-react";
import { TaskCard } from "../task/TaskCard";
import type { Column as ColumnType } from "../../types/board.types";
import type { Task } from "../../types/task.types";
import "./column.css";

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  totalTasks: number;
  onTaskClick: (task: Task) => void;
  onAddTask: () => void;
  onRenameColumn: (newName: string) => void;
  onDeleteColumn: () => void;
}

export function Column({
  column,
  tasks,
  totalTasks,
  onTaskClick,
  onAddTask,
  onRenameColumn,
  onDeleteColumn,
}: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(column.name);
  const [showMenu, setShowMenu] = useState(false);

  const handleSave = () => {
    if (name.trim() && name !== column.name) {
      onRenameColumn(name.trim());
    } else {
      setName(column.name);
    }
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm(`Delete column "${column.name}"? All tasks will be deleted.`)) {
      onDeleteColumn();
    }
    setShowMenu(false);
  };

  const handleRename = () => {
    setIsEditing(true);
    setShowMenu(false);
  };

  const isFiltered = tasks.length !== totalTasks;

  return (
    <div className="column">
      <div className="column-header">
        <div className="column-drag-handle" title="Drag to reorder">
          <GripVertical size={16} />
        </div>

        <div className="column-title-section">
          {isEditing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") {
                  setName(column.name);
                  setIsEditing(false);
                }
              }}
              autoFocus
              className="column-title-input"
            />
          ) : (
            <h3 className="column-title">{column.name}</h3>
          )}

          <div className="column-count">
            {isFiltered ? (
              <span>
                {tasks.length} / {totalTasks}
              </span>
            ) : (
              <span>{tasks.length}</span>
            )}
          </div>
        </div>

        <div className="column-actions">
          <button
            onClick={onAddTask}
            className="column-action-btn column-add-btn"
            title="Add task"
          >
            <Plus size={16} />
          </button>

          <div className="column-menu-wrapper">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="column-action-btn"
              title="More options"
            >
              <MoreVertical size={16} />
            </button>

            {showMenu && (
              <>
                <div
                  className="column-menu-backdrop"
                  onClick={() => setShowMenu(false)}
                />
                <div className="column-menu">
                  <button onClick={handleRename} className="column-menu-item">
                    <Edit2 size={14} />
                    Rename
                  </button>
                  <button
                    onClick={handleDelete}
                    className="column-menu-item column-menu-item-danger"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="column-empty">
            <p className="column-empty-text">
              {isFiltered ? "No tasks match filter" : "No tasks yet"}
            </p>
            <button onClick={onAddTask} className="column-empty-btn">
              <Plus size={16} />
              Add Task
            </button>
          </div>
        ) : (
          <div className="column-tasks">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => onTaskClick(task)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
