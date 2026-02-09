import { Search, Plus, Filter, X } from "lucide-react";
import "./board-toolbar.css";

interface BoardToolbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filterPriority: string;
  onFilterChange: (value: string) => void;
  onAddColumn: () => void;
}

export function BoardToolbar({
  searchTerm,
  onSearchChange,
  filterPriority,
  onFilterChange,
  onAddColumn,
}: BoardToolbarProps) {
  return (
    <div className="board-toolbar">
      <div className="toolbar-left">
        {/* SEARCH */}
        <div className="toolbar-search-wrapper">
          <Search className="toolbar-search-icon" />

          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="toolbar-search-input"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="toolbar-clear-btn"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* FILTER */}
        <div className="toolbar-filter-wrapper">
          {/* <Filter className="toolbar-filter-icon" /> */}

          {/* <select
            value={filterPriority}
            onChange={(e) => onFilterChange(e.target.value)}
            className="toolbar-filter-select"
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select> */}
        </div>
      </div>

      {/* ADD COLUMN */}
      <button onClick={onAddColumn} className="toolbar-add-btn">
        <Plus size={18} />
        Add Column
      </button>
    </div>
  );
}
