import { useState, useEffect, useCallback } from "react";
import { X, Trash2, Save, Clock, Calendar } from "lucide-react";
import { MoveTaskDropdown } from "./MoveTaskDropdown";
import { CommentSection } from "../comment/CommentSection";
import type { Task, Priority } from "../../types/task.types";
import type { Column } from "../../types/board.types";
import "./task-details-drawer.css";

interface TaskDetailsDrawerProps {
  isOpen: boolean;
  task: Task | null;
  columns: Column[];
  onClose: () => void;
  onUpdate: (
    taskId: string,
    data: { title?: string; description?: string; priority?: Priority },
  ) => void;
  onMove: (taskId: string, columnId: string) => void;
  onDelete: (taskId: string) => void;
}

export function TaskDetailsDrawer({
  isOpen,
  task,
  columns,
  onClose,
  onUpdate,
  onMove,
  onDelete,
}: TaskDetailsDrawerProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
      setPriority(task.priority);
      setHasChanges(false);
    }
  }, [task]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const saveChanges = useCallback(async () => {
    if (!task || !hasChanges) return;

    setIsSaving(true);
    try {
      const updates: any = {};
      if (title !== task.title) updates.title = title.trim();
      if (description !== (task.description || ""))
        updates.description = description.trim();
      if (priority !== task.priority) updates.priority = priority;

      if (Object.keys(updates).length > 0) {
        await onUpdate(task.id, updates);
        setHasChanges(false);
      }
    } catch (error) {
      console.error("Failed to save changes:", error);
    } finally {
      setIsSaving(false);
    }
  }, [task, title, description, priority, hasChanges, onUpdate]);

  useEffect(() => {
    if (!task || !hasChanges) return;

    const timer = setTimeout(() => {
      saveChanges();
    }, 1000); // Auto-save after 1 second of no changes

    return () => clearTimeout(timer);
  }, [title, description, priority, hasChanges, saveChanges, task]);

  if (!isOpen || !task) return null;

  const handleUpdateTitle = () => {
    if (title.trim() && title !== task.title) {
      setHasChanges(true);
    } else {
      setTitle(task.title);
    }
    setIsEditingTitle(false);
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    if (value !== (task.description || "")) {
      setHasChanges(true);
    }
  };

  const handlePriorityChange = (value: Priority) => {
    setPriority(value);
    if (value !== task.priority) {
      setHasChanges(true);
    }
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id);
      onClose();
    }
  };

  const handleMove = (columnId: string) => {
    onMove(task.id, columnId);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case "high":
        return "#dc2626";
      case "medium":
        return "#f59e0b";
      case "low":
        return "#3b82f6";
      default:
        return "#64748b";
    }
  };

  return (
    <>
      <div className="task-drawer-backdrop" onClick={onClose} />

      <div className="task-drawer">
        {/* Header */}
        <div className="task-drawer-header">
          <div className="drawer-header-content">
            {isEditingTitle ? (
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={handleUpdateTitle}
                autoFocus
                className="task-drawer-title-input"
                maxLength={100}
              />
            ) : (
              <h2
                onClick={() => setIsEditingTitle(true)}
                className="task-drawer-title"
              >
                {task.title}
              </h2>
            )}

            {(hasChanges || isSaving) && (
              <div className="drawer-save-status">
                {isSaving ? (
                  <>
                    <span className="save-spinner"></span>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={14} />
                    <span>Unsaved changes</span>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="task-drawer-close"
            aria-label="Close drawer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="task-drawer-body">
          {/* Meta Information */}
          <div className="drawer-meta-section">
            <div className="drawer-meta-item">
              <Clock size={14} />
              <span className="drawer-meta-label">Created:</span>
              <span className="drawer-meta-value">
                {formatDate(task.createdAt)}
              </span>
            </div>
            {task.updatedAt && task.updatedAt !== task.createdAt && (
              <div className="drawer-meta-item">
                <Calendar size={14} />
                <span className="drawer-meta-label">Updated:</span>
                <span className="drawer-meta-value">
                  {formatDate(task.updatedAt)}
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="drawer-group">
            <label className="drawer-label">Description</label>
            <textarea
              value={description}
              onChange={(e) => handleDescriptionChange(e.target.value)}
              className="drawer-textarea"
              rows={5}
              placeholder="Add a description..."
              maxLength={500}
            />
            <p className="drawer-hint">{description.length} / 500 characters</p>
          </div>

          {/* Priority */}
          <div className="drawer-group">
            <label className="drawer-label">Priority</label>
            <div className="drawer-priority-selector">
              {(["low", "medium", "high"] as Priority[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePriorityChange(p)}
                  className={`priority-btn ${priority === p ? "priority-btn-active" : ""}`}
                  style={
                    {
                      "--priority-color": getPriorityColor(p),
                    } as React.CSSProperties
                  }
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Move Column */}
          <div className="drawer-group">
            <MoveTaskDropdown
              columns={columns}
              currentColumnId={task.columnId}
              onMove={handleMove}
            />
          </div>

          {/* Delete Button */}
          <button className="drawer-delete-btn" onClick={handleDelete}>
            <Trash2 size={16} />
            Delete Task
          </button>

          {/* Comments */}
          <div className="drawer-comments">
            <h3 className="drawer-comments-title">
              Comments
              {task.commentCount ? ` (${task.commentCount})` : ""}
            </h3>
            <CommentSection taskId={task.id} />
          </div>
        </div>
      </div>
    </>
  );
}
