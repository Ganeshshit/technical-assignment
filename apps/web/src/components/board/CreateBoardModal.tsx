import { useState, FormEvent } from "react";
import { Modal } from "../common/Modal";
import { Plus, FileText } from "lucide-react";
import type { CreateBoardInput } from "../../types/board.types";
import "./create-board-modal.css";

interface CreateBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateBoardInput) => Promise<void>;
  isLoading?: boolean;
}

export function CreateBoardModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: CreateBoardModalProps) {
  const [formData, setFormData] = useState<CreateBoardInput>({
    name: "",
    description: "",
  });

  const [errors, setErrors] = useState<{ name?: string }>({});

  const validateForm = () => {
    const newErrors: { name?: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = "Board name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Board name must be at least 3 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await onSubmit(formData);
      setFormData({ name: "", description: "" });
      setErrors({});
      onClose();
    } catch (error) {
      console.error("Failed to create board:", error);
    }
  };

  const handleClose = () => {
    setFormData({ name: "", description: "" });
    setErrors({});
    onClose();
  };

  const isDisabled = isLoading || !formData.name.trim();

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Board">
      <form onSubmit={handleSubmit} className="board-form">
        {/* Board Name */}
        <div className="board-form-group">
          <label htmlFor="board-name" className="board-label">
            <FileText className="label-icon" />
            Board Name
            <span className="label-required">*</span>
          </label>
          <input
            id="board-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="e.g., Product Roadmap, Marketing Campaign"
            className={`board-input ${errors.name ? "board-input-error" : ""}`}
            maxLength={50}
            disabled={isLoading}
          />
          {errors.name && (
            <span className="board-input-error-text">{errors.name}</span>
          )}
          <div className="board-input-hint">
            {formData.name.length}/50 characters
          </div>
        </div>

        {/* Description */}
        <div className="board-form-group">
          <label htmlFor="board-description" className="board-label">
            Description
            <span className="label-optional">(Optional)</span>
          </label>
          <textarea
            id="board-description"
            rows={4}
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Add a brief description of what this board is for..."
            className="board-textarea"
            maxLength={200}
            disabled={isLoading}
          />
          <div className="board-input-hint">
            {formData.description?.length || 0}/200 characters
          </div>
        </div>

        {/* Actions */}
        <div className="board-actions">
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
                <span className="btn-loader"></span>
                Creating...
              </>
            ) : (
              <>
                <Plus className="btn-icon" />
                Create Board
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
