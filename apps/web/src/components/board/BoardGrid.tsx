import { BoardCard } from "./BoardCard";
import type { Board } from "../../types/board.types";
import "./board-grid.css";

interface BoardGridProps {
  boards: Board[];
}

export function BoardGrid({ boards }: BoardGridProps) {
  return (
    <div className="board-grid-container">
      <div className="board-grid">
        {boards.map((board, index) => (
          <div
            key={board.id}
            className="board-grid-item"
            style={{
              animationDelay: `${index * 0.05}s`,
            }}
          >
            <BoardCard board={board} />
          </div>
        ))}
      </div>
    </div>
  );
}
