import { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, ClipboardList, User, LogOut, X } from "lucide-react";
import { useAuthStore } from "../../store/auth.store";
import "./sidebar.css";

export interface SidebarRef {
  toggle: () => void;
  close: () => void;
}

export const Sidebar = forwardRef<SidebarRef>((_, ref) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);

  // Check if current route is a board detail page
  const isBoardDetailPage = /^\/boards\/[^/]+$/.test(location.pathname);

  useImperativeHandle(ref, () => ({
    toggle: () => setIsMobileOpen((prev) => !prev),
    close: () => setIsMobileOpen(false),
  }));

  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsMobileOpen(false);
  };

  const closeMobileSidebar = () => {
    if (window.innerWidth <= 768) {
      setIsMobileOpen(false);
    }
  };

  // Close sidebar on route change (mobile)
  useEffect(() => {
    closeMobileSidebar();
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${isMobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <h1 className="sidebar-title">Team Boards</h1>
          </div>

          <button
            className="sidebar-close-btn"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            onClick={closeMobileSidebar}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
            }
          >
            <LayoutDashboard className="sidebar-icon" />
            <span className="sidebar-link-text">Dashboard</span>
          </NavLink>

          {/* Only show Boards link when on a board detail page */}
          {isBoardDetailPage && (
            <div
              className="sidebar-link sidebar-link-active"
              style={{ cursor: "default" }}
            >
              <ClipboardList className="sidebar-icon" />
              <span className="sidebar-link-text">Board</span>
            </div>
          )}

          <NavLink
            to="/profile"
            onClick={closeMobileSidebar}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
            }
          >
            <User className="sidebar-icon" />
            <span className="sidebar-link-text">Profile</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button
            onClick={handleLogout}
            className="sidebar-link sidebar-logout"
          >
            <LogOut className="sidebar-icon" />
            <span className="sidebar-link-text">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
});

Sidebar.displayName = "Sidebar";
