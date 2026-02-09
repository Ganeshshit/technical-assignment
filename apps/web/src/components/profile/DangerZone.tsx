import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogout } from "../../hooks/useAuth";
import "./DangerZone.css";
import { DoorClosed, Skull, TrashIcon } from "lucide-react";

export function DangerZone() {
  const navigate = useNavigate();
  const logout = useLogout();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDeleteAccount = () => {
    // This would call an API endpoint to delete the account
    alert("Account deletion is not implemented in this demo");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="danger-zone">
      <div className="danger-zone-header">
        <div className="danger-icon"><Skull className="w-10 h-10" /></div>
        <div>
          <h2 className="danger-title">Danger Zone</h2>
          <p className="danger-subtitle">
            These actions are irreversible. Please proceed with caution.
          </p>
        </div>
      </div>

      <div className="danger-actions">
        <div className="danger-action-card logout-card">
          <div className="action-content">
            <div className="action-header">
              <span className="action-icon"><DoorClosed className="w-4 h-4" /></span>
              <div>
                <h3 className="action-title">Logout from All Devices</h3>
                <p className="action-description">
                  Sign out from all active sessions across all devices
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="action-button logout-button"
          >
            <span>Logout</span>
            <span className="button-arrow">→</span>
          </button>
        </div>

        <div className="danger-action-card delete-card">
          <div className="action-content">
            <div className="action-header">
              <span className="action-icon"><TrashIcon className="w-4 h-4" /></span>
              <div>
                <h3 className="action-title">Delete Account</h3>
                <p className="action-description">
                  Permanently delete your account and all associated data
                </p>
              </div>
            </div>
          </div>

          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="action-button delete-button"
            >
              <span>Delete Account</span>
              <span className="button-arrow">→</span>
            </button>
          ) : (
            <div className="confirm-delete">
              <p className="confirm-message">
                Are you absolutely sure? This action cannot be undone and will
                permanently delete all your data.
              </p>
              <div className="confirm-actions">
                <button
                  onClick={handleDeleteAccount}
                  className="confirm-button delete-confirm"
                >
                  <span className="confirm-icon"><Skull className="w-4 h-4" /></span>
                  Yes, Delete Forever
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="confirm-button cancel-button"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
