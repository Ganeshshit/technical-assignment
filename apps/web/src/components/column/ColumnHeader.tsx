import { useState, useRef, useEffect } from "react";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import "./column-header.css";

interface ColumnHeaderProps {
  name: string;
  taskCount: number;
  onRename?: (newName: string) => void;
  onDelete?: () => void;
}

export function ColumnHeader({
  name,
  taskCount,
  onRename,
  onDelete,
}: ColumnHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [columnName, setColumnName] = useState(name);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  const handleSave = () => {
    if (columnName.trim() && columnName !== name) {
      onRename?.(columnName.trim());
    } else {
      setColumnName(name);
    }
    setIsEditing(false);
  };

  return (
    <div className="column-header">
      <div className="column-header-left">
        {isEditing ? (
          <input
            type="text"
            value={columnName}
            onChange={(e) => setColumnName(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") {
                setColumnName(name);
                setIsEditing(false);
              }
            }}
            autoFocus
            className="column-title-input"
          />
        ) : (
          <>
            <h3
              onClick={() => setIsEditing(true)}
              className="column-title"
              title="Click to rename"
            >
              {name}
            </h3>
            <span className="column-badge">{taskCount}</span>
          </>
        )}
      </div>

      <div className="column-menu-wrapper" ref={menuRef}>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="column-menu-btn"
          aria-label="Column options"
        >
          <MoreVertical size={18} />
        </button>

        {showMenu && (
          <div className="column-menu">
            <button
              onClick={() => {
                setIsEditing(true);
                setShowMenu(false);
              }}
              className="column-menu-item"
            >
              <Pencil className="column-menu-icon" />
              Rename
            </button>

            <button
              onClick={() => {
                if (confirm(`Delete "${name}" column?`)) {
                  onDelete?.();
                }
                setShowMenu(false);
              }}
              className="column-menu-item delete"
            >
              <Trash2 className="column-menu-icon" />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
