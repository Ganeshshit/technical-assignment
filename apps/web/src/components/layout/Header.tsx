import { Menu } from "lucide-react";
import { useAuthStore } from "../../store/auth.store";
import "./header.css";

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const user = useAuthStore((state) => state.user);

  const initial = user?.name?.charAt(0).toUpperCase() ?? "?";

  return (
    <header className="app-header">
      <button
        className="header-menu-btn"
        onClick={onMenuToggle}
        aria-label="Toggle menu"
      >
        <Menu size={24} />
      </button>

      <div className="header-spacer" />

      <div className="header-user">
        <div className="header-user-info">
          <div className="header-user-name">{user?.name}</div>
          <div className="header-user-email">{user?.email}</div>
        </div>

        <div className="header-avatar">{initial}</div>
      </div>
    </header>
  );
}
