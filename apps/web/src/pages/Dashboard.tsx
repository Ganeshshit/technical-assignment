import { useState, useMemo, useEffect } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { BoardGrid } from "../components/board/BoardGrid";
import { BoardFilterBar } from "../components/board/BoardFilterBar";
import { CreateBoardModal } from "../components/board/CreateBoardModal";
import { EmptyState } from "../components/common/EmptyState";
import { Loader } from "../components/common/Loader";
import { ErrorState } from "../components/common/ErrorState";
import { useBoardStore } from "../store/board.store";
import { useDebounce } from "../hooks/useDebounce";
import { Plus, LayoutDashboard } from "lucide-react";
import "./dashboard.css";

export function Dashboard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("updated");

  const {
    boards,
    isLoadingBoards,
    boardsError,
    fetchBoards,
    createBoard,
    clearBoardsError,
  } = useBoardStore();

  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    fetchBoards();
  }, [fetchBoards]);

  const filteredAndSortedBoards = useMemo(() => {
    let result = [...boards];

    if (debouncedSearch) {
      const search = debouncedSearch.toLowerCase();
      result = result.filter(
        (board) =>
          board.name.toLowerCase().includes(search) ||
          board.description?.toLowerCase().includes(search),
      );
    }

    result.sort((a, b) => {
      if (sortBy === "updated") {
        return (
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
      }
      if (sortBy === "created") {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

    return result;
  }, [boards, debouncedSearch, sortBy]);

  const handleCreateBoard = async (data: {
    name: string;
    description?: string;
  }) => {
    await createBoard(data);
    setIsCreateModalOpen(false);
  };

  if (isLoadingBoards && boards.length === 0) {
    return (
      <AppLayout>
        <Loader />
      </AppLayout>
    );
  }

  if (boardsError) {
    return (
      <AppLayout>
        <ErrorState
          message={boardsError}
          onRetry={() => {
            clearBoardsError();
            fetchBoards();
          }}
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="dashboard-page">
        {/* Hero Header */}
        <div className="dashboard-hero">
          <div className="dashboard-hero-content">
            <div className="dashboard-icon-wrapper">
              <LayoutDashboard className="dashboard-hero-icon" />
            </div>
            <div className="dashboard-title-group">
              <h1 className="dashboard-title">My Boards</h1>
              <p className="dashboard-subtitle">
                Manage and organize all your project boards in one place
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="dashboard-create-btn"
          >
            <Plus className="dashboard-create-icon" />
            <span className="dashboard-create-text">Create Board</span>
          </button>
        </div>

        {/* Stats Bar */}
        {boards.length > 0 && (
          <div className="dashboard-stats">
            <div className="stat-card">
              <div className="stat-value">{boards.length}</div>
              <div className="stat-label">Total Boards</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{filteredAndSortedBoards.length}</div>
              <div className="stat-label">Showing</div>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        {boards.length > 0 && (
          <BoardFilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        )}

        {/* Content */}
        <div className="dashboard-content">
          {filteredAndSortedBoards.length === 0 ? (
            boards.length === 0 ? (
              <EmptyState
                title="No Boards Yet"
                description="Create your first board to start organizing tasks and boost your productivity."
                actionLabel="Create Your First Board"
                onAction={() => setIsCreateModalOpen(true)}
              />
            ) : (
              <EmptyState
                title="No Boards Found"
                description={`No boards match "${searchTerm}". Try adjusting your search.`}
              />
            )
          ) : (
            <BoardGrid boards={filteredAndSortedBoards} />
          )}
        </div>

        {/* Modal */}
        <CreateBoardModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateBoard}
          isLoading={isLoadingBoards}
        />
      </div>
    </AppLayout>
  );
}
