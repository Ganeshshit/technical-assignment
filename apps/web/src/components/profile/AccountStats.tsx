import { useEffect, useState } from "react";
import { useBoardStore } from "../../store/board.store";
import { useTaskStore } from "../../store/task.store";
import "./AccountStats.css";
import { BookDashed, Check, PaperclipIcon } from "lucide-react";

export function AccountStats() {
  const { boards, fetchBoards } = useBoardStore();
  const { tasksByColumn } = useTaskStore();

  const [stats, setStats] = useState({
    totalBoards: 0,
    totalTasks: 0,
    completedTasks: 0,
  });

  useEffect(() => {
    fetchBoards();
  }, [fetchBoards]);

  useEffect(() => {
    const allTasks = Object.values(tasksByColumn).flat();
    setStats({
      totalBoards: boards.length,
      totalTasks: allTasks.length,
      completedTasks: allTasks.filter((t) => t.columnId.includes("done"))
        .length,
    });
  }, [boards, tasksByColumn]);

  const statCards = [
    {
      label: "Total Boards",
      value: stats.totalBoards,
      icon: <BookDashed className="w-4 h-4" />,
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      bgColor: "rgba(59, 130, 246, 0.08)",
    },
    {
      label: "Active Tasks",
      value: stats.totalTasks,
      icon: <PaperclipIcon className="w-4 h-4" />,
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
      bgColor: "rgba(139, 92, 246, 0.08)",
    },
    {
      label: "Completed",
      value: stats.completedTasks,
      icon: <Check className="w-4 h-4" />,
      color: "#10b981",
      gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      bgColor: "rgba(16, 185, 129, 0.08)",
    },
  ];

  return (
    <div className="account-stats">
      <div className="account-stats-header">
        <h2 className="account-stats-title">Your Activity</h2>
        <p className="account-stats-subtitle">Overview of your workspace</p>
      </div>

      <div className="account-stats-grid">
        {statCards.map((stat, index) => (
          <div
            key={stat.label}
            className="stat-card"
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            <div
              className="stat-card-background"
              style={{ background: stat.bgColor }}
            ></div>
            <div className="stat-card-content">
              <div className="stat-icon-wrapper">
                <span className="stat-icon">{stat.icon}</span>
              </div>
              <div className="stat-info">
                <div
                  className="stat-value"
                  style={{
                    background: stat.gradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
            <div className="stat-card-shine"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
