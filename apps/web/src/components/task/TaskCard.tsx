import { Clock, MessageSquare, AlertCircle } from "lucide-react";
import type { Task, Priority } from "../../types/task.types";
import "./task-card.css";

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const getPriorityConfig = (priority: Priority) => {
    switch (priority) {
      case "high":
        return {
          label: "High",
          className: "priority-high",
          icon: <AlertCircle size={12} />,
        };
      case "medium":
        return {
          label: "Medium",
          className: "priority-medium",
          icon: <AlertCircle size={12} />,
        };
      case "low":
        return {
          label: "Low",
          className: "priority-low",
          icon: <AlertCircle size={12} />,
        };
      default:
        return {
          label: "Medium",
          className: "priority-medium",
          icon: <AlertCircle size={12} />,
        };
    }
  };

  const priorityConfig = getPriorityConfig(task.priority);

  const formatDate = (date: Date) => {
    const d = new Date(date);
    const now = new Date();
    const diffTime = d.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
    if (diffDays > 1 && diffDays <= 7) return `In ${diffDays} days`;

    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const commentCount = task.commentCount || 0;

  return (
    <div className="task-card" onClick={onClick}>
      <div className="task-card-header">
        <div className={`task-priority-badge ${priorityConfig.className}`}>
          {priorityConfig.icon}
          <span>{priorityConfig.label}</span>
        </div>
      </div>

      <h4 className="task-card-title">{task.title}</h4>

      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <div className="task-card-meta">
          {task.dueDate && (
            <div className="task-meta-item">
              <Clock size={14} />
              <span>{formatDate(task.dueDate)}</span>
            </div>
          )}

          {commentCount > 0 && (
            <div className="task-meta-item">
              <MessageSquare size={14} />
              <span>{commentCount}</span>
            </div>
          )}
        </div>

        {task.assignedTo && (
          <div className="task-card-avatar" title={task.assignedTo}>
            {task.assignedTo.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
    </div>
  );
}
