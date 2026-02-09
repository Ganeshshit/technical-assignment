import { useUser } from "../../hooks/useAuth";
import "./ProfileHeader.css";

export function ProfileHeader() {
  const user = useUser();

  if (!user) return null;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="profile-header">
      <div className="profile-header-gradient-bg"></div>
      <div className="profile-header-content">
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar">
            <span className="profile-avatar-initials">
              {getInitials(user.name)}
            </span>
          </div>
          <div className="profile-avatar-glow"></div>
        </div>

        <div className="profile-info">
          <h1 className="profile-name">{user.name}</h1>
          <div className="profile-details">
            <span className="profile-email">{user.email}</span>
            <span className="profile-divider">•</span>
            <span className="profile-member-since">
              Member since {formatDate(user.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
