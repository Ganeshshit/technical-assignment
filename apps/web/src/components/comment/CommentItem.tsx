import { Trash2, User } from "lucide-react";
import type { Comment } from "../../types/task.types";
import { useAuthStore } from "../../store/auth.store";
import "./comment-item.css";

interface CommentItemProps {
  comment: Comment;
  onDelete?: (commentId: string) => void;
}

export function CommentItem({ comment, onDelete }: CommentItemProps) {
  const user = useAuthStore((state) => state.user);
  const isOwner = user?.id === comment.userId;

  const timeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);

    if (months > 0) return `${months}mo ago`;
    if (weeks > 0) return `${weeks}w ago`;
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "Just now";
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
      "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
      "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
      "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
    ];

    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const handleDelete = () => {
    if (confirm("Delete this comment?")) {
      onDelete?.(comment.id);
    }
  };

  return (
    <div className="comment-item">
      <div
        className="comment-avatar"
        style={{ background: getAvatarColor(comment.userName || "User") }}
      >
        {comment.userName ? (
          comment.userName.charAt(0).toUpperCase()
        ) : (
          <User size={14} />
        )}
      </div>

      <div className="comment-body">
        <div className="comment-header">
          <div className="comment-user-group">
            <span className="comment-username">
              {comment.userName || "Anonymous"}
            </span>
            <span className="comment-time">{timeAgo(comment.createdAt)}</span>
          </div>

          {isOwner && onDelete && (
            <button
              onClick={handleDelete}
              className="comment-delete-btn"
              aria-label="Delete comment"
              title="Delete comment"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>

        <p className="comment-text">{comment.content}</p>
      </div>
    </div>
  );
}
