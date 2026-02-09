import { useState, FormEvent } from "react";
import { Modal } from "../common/Modal";
import { Columns } from "lucide-react";
import "./create-column-modal.css";

interface CreateColumnModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string) => Promise<void>;
  isLoading?: boolean;
}

export function CreateColumnModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: CreateColumnModalProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Column name is required");
      return;
    }

    try {
      await onSubmit(name.trim());
      setName("");
      setError("");
      onClose();
    } catch (err) {
      setError("Failed to create column. Please try again.");
      console.error("Failed to create column:", err);
    }
  };

  const handleClose = () => {
    setName("");
    setError("");
    onClose();
  };

  const isDisabled = isLoading || !name.trim();

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Column">
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="modal-icon-wrapper">
          <div className="modal-icon modal-icon-primary">
            <Columns size={24} />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="column-name" className="form-label">
            Column Name <span className="form-required">*</span>
          </label>
          <input
            id="column-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="e.g., In Progress, Done, Review"
            className={`form-input ${error ? "form-input-error" : ""}`}
            disabled={isLoading}
            maxLength={50}
          />
          {error && <p className="form-error">{error}</p>}
          <p className="form-hint">Choose a clear name for your column</p>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            onClick={handleClose}
            disabled={isLoading}
            className="btn btn-secondary"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isDisabled}
            className="btn btn-primary"
          >
            {isLoading ? (
              <>
                <span className="btn-spinner"></span>
                Creating...
              </>
            ) : (
              "Create Column"
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
