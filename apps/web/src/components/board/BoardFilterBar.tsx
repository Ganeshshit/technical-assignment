import { Search, ArrowUpDown, Filter } from "lucide-react";
import "./board-filter-bar.css";

interface BoardFilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
}

export function BoardFilterBar({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
}: BoardFilterBarProps) {
  return (
    <div className="board-filter-bar">
      <div className="filter-bar-content">
        {/* Search Input */}
        <div className="filter-input-wrapper filter-search">
          <Search className="filter-icon filter-icon-search" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search boards by name or description..."
            className="filter-input"
          />
          {searchTerm && (
            <button
              className="filter-clear-btn"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="filter-input-wrapper filter-sort">
          <ArrowUpDown className="filter-icon filter-icon-sort" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="filter-select"
          >
            <option value="updated">Last Updated</option>
            <option value="created">Date Created</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
