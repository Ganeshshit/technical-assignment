import { Circle } from "lucide-react";
import type { Priority } from "../../types/task.types";
import "./priority-badge.css";

interface PriorityBadgeProps {
  priority: Priority;
}

const priorityConfig = {
  high: {
    label: "High",
    className: "priority-high",
  },
  medium: {
    label: "Medium",
    className: "priority-medium",
  },
  low: {
    label: "Low",
    className: "priority-low",
  },
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = priorityConfig[priority];

  return (
    <span className={`priority-badge ${config.className}`}>
      <Circle className="priority-icon" fill="currentColor" />
      {config.label}
    </span>
  );
}
