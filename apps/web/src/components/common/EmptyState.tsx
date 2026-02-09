import { Inbox } from "lucide-react";
import "./empty-state.css";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = "Nothing here yet",
  description = "There is no data to display right now.",
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <Inbox className="empty-state-icon" />

      <h2 className="empty-state-title">{title}</h2>

      <p className="empty-state-description">{description}</p>

      {actionLabel && onAction && (
        <button className="empty-state-action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
