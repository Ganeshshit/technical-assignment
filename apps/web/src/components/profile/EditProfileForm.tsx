import { useState, FormEvent } from "react";
import {
  useUser,
  useUpdateProfile,
  useIsLoading,
  useError,
} from "../../hooks/useAuth";
import "./EditProfileForm.css";
import { Pen, SaveAll } from "lucide-react";

export function EditProfileForm() {
  const user = useUser();
  const updateProfile = useUpdateProfile();
  const isLoading = useIsLoading();
  const error = useError();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const hasChanges =
    formData.name !== user?.name || formData.email !== user?.email;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");

    try {
      const updates: any = {};
      if (formData.name !== user?.name) updates.name = formData.name;
      if (formData.email !== user?.email) updates.email = formData.email;

      if (Object.keys(updates).length > 0) {
        await updateProfile(updates);
        setSuccessMessage("Profile updated successfully!");
        setTimeout(() => setSuccessMessage(""), 3000);
      }
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  return (
    <div className="edit-profile-form-container">
      <div className="form-header">
        <div className="form-icon"><Pen className="w-6 h-6" /></div>
        <h2 className="form-title">Edit Profile</h2>
        <p className="form-subtitle">Update your personal information</p>
      </div>

      {error && (
        <div className="alert alert-error">
          <span className="alert-message">{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success">
          <span className="alert-icon">✓</span>
          <span className="alert-message">{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="profile-form">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name
          </label>
          <div className="input-wrapper">
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              className="form-input"
              placeholder="Enter your full name"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <div className="input-wrapper">
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
              className="form-input"
              placeholder="Enter your email"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!hasChanges || isLoading}
          className={`submit-button ${!hasChanges || isLoading ? "disabled" : ""}`}
        >
          {isLoading ? (
            <>
              <span className="button-spinner"></span>
              Saving...
            </>
          ) : (
            <>
              <span className="button-icon"><SaveAll /></span>
              Save Changes
            </>
          )}
        </button>
      </form>
    </div>
  );
}
