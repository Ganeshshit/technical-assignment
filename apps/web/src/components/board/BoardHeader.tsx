import { useState } from "react";
import { Users, Settings, BarChart3, Calendar } from "lucide-react";
import type { Board } from "../../types/board.types";
import "./board-header.css";

interface BoardHeaderProps {
  board: Board;
  onUpdateBoard?: (name: string) => void;
  totalTasks?: number;
  totalColumns?: number;
}

export function BoardHeader({
  board,
  onUpdateBoard,
  totalTasks = 0,
  totalColumns = 0,
}: BoardHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(board.name);

  const handleSave = () => {
    if (name.trim() && name !== board.name) {
      onUpdateBoard?.(name.trim());
    } else {
      setName(board.name);
    }
    setIsEditing(false);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="board-header">
      <div className="board-header-main">
        <div className="board-header-info">
          {isEditing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") {
                  setName(board.name);
                  setIsEditing(false);
                }
              }}
              autoFocus
              className="board-title-input"
            />
          ) : (
            <h1
              onClick={() => setIsEditing(true)}
              className="board-title"
              title="Click to rename"
            >
              {board.name}
            </h1>
          )}

          {board.description && (
            <p className="board-description">{board.description}</p>
          )}

          <div className="board-meta">
            <div className="board-meta-item">
              <Calendar size={14} />
              <span>Created {formatDate(board.createdAt)}</span>
            </div>
          </div>
        </div>

        <div className="board-header-actions">
          <button className="board-header-btn btn-secondary">
            <Users className="board-header-icon" />
            <span className="btn-text">Invite</span>
          </button>

          <button
            className="board-header-btn btn-secondary"
            aria-label="Board settings"
          >
            <Settings className="board-header-icon" />
          </button>
        </div>
      </div>

      {/* Statistics Bar */}
      <div className="board-stats">
        <div className="board-stat-card">
          <div className="board-stat-icon board-stat-icon-primary">
            <BarChart3 size={18} />
          </div>
          <div className="board-stat-content">
            <div className="board-stat-value">{totalColumns}</div>
            <div className="board-stat-label">Columns</div>
          </div>
        </div>

        <div className="board-stat-card">
          <div className="board-stat-icon board-stat-icon-success">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 11l3 3L22 4"></path>
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
            </svg>
          </div>
          <div className="board-stat-content">
            <div className="board-stat-value">{totalTasks}</div>
            <div className="board-stat-label">Total Tasks</div>
          </div>
        </div>

        <div className="board-stat-card">
          <div className="board-stat-icon board-stat-icon-warning">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="board-stat-content">
            <div className="board-stat-value">Active</div>
            <div className="board-stat-label">Status</div>
          </div>
        </div>
      </div>
    </div>
  );
}
