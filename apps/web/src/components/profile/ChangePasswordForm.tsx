import { useState, FormEvent } from "react";
import {
  useChangePassword,
  useIsLoading,
  useError,
  useClearError,
} from "../../hooks/useAuth";
import "./ChangePasswordForm.css";
import { Check, Eye, EyeOff, Lock, SaveAll } from "lucide-react";

export function ChangePasswordForm() {
  const changePassword = useChangePassword();
  const isLoading = useIsLoading();
  const error = useError();
  const clearError = useClearError();

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [validationError, setValidationError] = useState("");
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");
    setValidationError("");
    clearError();

    // Validation
    if (formData.newPassword.length < 8) {
      setValidationError("New password must be at least 8 characters");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setValidationError("Passwords do not match");
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      setValidationError(
        "New password must be different from current password",
      );
      return;
    }

    try {
      await changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      setSuccessMessage("Password changed successfully!");
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      console.error("Failed to change password:", err);
    }
  };

  const displayError = validationError || error;

  const getPasswordStrength = (password: string) => {
    if (!password) return { label: "", strength: 0, color: "" };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;

    if (strength <= 2) return { label: "Weak", strength: 1, color: "#ef4444" };
    if (strength <= 3) return { label: "Fair", strength: 2, color: "#f59e0b" };
    if (strength <= 4) return { label: "Good", strength: 3, color: "#3b82f6" };
    return { label: "Strong", strength: 4, color: "#10b981" };
  };

  const passwordStrength = getPasswordStrength(formData.newPassword);

  return (
    <div className="change-password-form-container">
      <div className="form-header">
        <div className="form-icon">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="form-title">Change Password</h2>
        <p className="form-subtitle">Ensure your account stays secure</p>
      </div>

      {displayError && (
        <div className="alert alert-error">
          <span className="alert-message">{displayError}</span>
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success">
          <span className="alert-icon">
            <Check className="w-4 h-4" />
          </span>
          <span className="alert-message">{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="password-form">
        <div className="form-group">
          <label htmlFor="currentPassword" className="form-label">
            Current Password
          </label>
          <div className="input-wrapper">
            <input
              id="currentPassword"
              type={showPasswords.current ? "text" : "password"}
              value={formData.currentPassword}
              onChange={(e) =>
                setFormData({ ...formData, currentPassword: e.target.value })
              }
              required
              className="form-input password-input"
              placeholder="Enter current password"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({
                  ...showPasswords,
                  current: !showPasswords.current,
                })
              }
              className="password-toggle"
            >
              {showPasswords.current ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="newPassword" className="form-label">
            New Password
          </label>
          <div className="input-wrapper">
            <input
              id="newPassword"
              type={showPasswords.new ? "text" : "password"}
              value={formData.newPassword}
              onChange={(e) =>
                setFormData({ ...formData, newPassword: e.target.value })
              }
              required
              minLength={8}
              className="form-input password-input"
              placeholder="Enter new password"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({ ...showPasswords, new: !showPasswords.new })
              }
              className="password-toggle"
            >
              {showPasswords.new ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </button>
          </div>

          {formData.newPassword && (
            <div className="password-strength">
              <div className="password-strength-bar">
                <div
                  className="password-strength-fill"
                  style={{
                    width: `${(passwordStrength.strength / 4) * 100}%`,
                    backgroundColor: passwordStrength.color,
                  }}
                ></div>
              </div>
              <span
                className="password-strength-label"
                style={{ color: passwordStrength.color }}
              >
                {passwordStrength.label}
              </span>
            </div>
          )}

          <small className="form-hint">Must be at least 8 characters</small>
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword" className="form-label">
            Confirm New Password
          </label>
          <div className="input-wrapper">
            <input
              id="confirmPassword"
              type={showPasswords.confirm ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
              required
              className="form-input password-input"
              placeholder="Confirm new password"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({
                  ...showPasswords,
                  confirm: !showPasswords.confirm,
                })
              }
              className="password-toggle"
            >
              {showPasswords.confirm ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`submit-button ${isLoading ? "disabled" : ""}`}
        >
          {isLoading ? (
            <>
              <span className="button-spinner"></span>
              Changing...
            </>
          ) : (
            <>
              <span className="button-icon"><SaveAll className="w-4 h-4" /></span>
              Change Password
            </>
          )}
        </button>
      </form>
    </div>
  );
}
