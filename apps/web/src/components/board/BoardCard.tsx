import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MoreVertical,
  ClipboardList,
  Clock,
  TrendingUp,
  Edit2,
  Trash2,
  Copy,
} from "lucide-react";
import type { Board } from "../../types/board.types";
import "./board-card.css";

interface BoardCardProps {
  board: Board;
  taskCount?: number;
}

export function BoardCard({ board, taskCount = 0 }: BoardCardProps) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const timeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "Just now";
  };

  // Generate a consistent color based on board name
  const getGradient = (name: string) => {
    const gradients = [
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    ];

    const index = name.charCodeAt(0) % gradients.length;
    return gradients[index];
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(!isMenuOpen);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(false);
    // TODO: Implement edit functionality
    console.log("Edit board:", board.id);
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(false);
    // TODO: Implement duplicate functionality
    console.log("Duplicate board:", board.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(false);
    // TODO: Implement delete functionality
    console.log("Delete board:", board.id);
  };

  return (
    <div className="board-card" onClick={() => navigate(`/boards/${board.id}`)}>
      {/* Header with gradient */}
      <div
        className="board-card-gradient"
        style={{ background: getGradient(board.name) }}
      >
        <div className="board-card-menu-wrapper" ref={menuRef}>
          <button
            className="board-card-menu"
            onClick={handleMenuClick}
            aria-label="Board options"
            aria-expanded={isMenuOpen}
          >
            <MoreVertical size={18} />
          </button>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <div className="board-card-dropdown">
              <button className="dropdown-item" onClick={handleEdit}>
                <Edit2 className="dropdown-icon" />
                <span>Edit Board</span>
              </button>
              <button className="dropdown-item" onClick={handleDuplicate}>
                <Copy className="dropdown-icon" />
                <span>Duplicate</span>
              </button>
              <div className="dropdown-divider"></div>
              <button
                className="dropdown-item dropdown-item-danger"
                onClick={handleDelete}
              >
                <Trash2 className="dropdown-icon" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="board-card-content">
        <h3 className="board-card-title">{board.name}</h3>

        {board.description && (
          <p className="board-card-description">{board.description}</p>
        )}

        {/* Stats */}
        <div className="board-card-stats">
          <div className="board-stat">
            <ClipboardList className="board-stat-icon" />
            <span className="board-stat-text">{taskCount} tasks</span>
          </div>

          <div className="board-stat">
            <Clock className="board-stat-icon" />
            <span className="board-stat-text">{timeAgo(board.updatedAt)}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="board-card-footer">
        <TrendingUp className="board-trend-icon" />
        <span className="board-card-footer-text">View Board</span>
      </div>
    </div>
  );
}
