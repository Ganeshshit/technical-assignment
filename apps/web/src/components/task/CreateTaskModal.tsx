import { useState, FormEvent } from "react";
import { Modal } from "../common/Modal";
import { CheckSquare, AlertCircle } from "lucide-react";
import type { CreateTaskInput, Priority } from "../../types/task.types";
import "./create-task-modal.css";

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTaskInput) => Promise<void>;
  isLoading?: boolean;
}

export function CreateTaskModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}: CreateTaskModalProps) {
  const [formData, setFormData] = useState<CreateTaskInput>({
    title: "",
    description: "",
    priority: "medium",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Task title is required";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        description: formData.description?.trim(),
      });
      handleClose();
    } catch (err) {
      setErrors({ submit: "Failed to create task. Please try again." });
      console.error("Failed to create task:", err);
    }
  };

  const handleClose = () => {
    setFormData({ title: "", description: "", priority: "medium" });
    setErrors({});
    onClose();
  };

  const handleChange = (field: keyof CreateTaskInput, value: any) => {
    setFormData({ ...formData, [field]: value });
    // Clear error for this field
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const isDisabled = isLoading || !formData.title.trim();

  const priorityOptions = [
    { value: "low", label: "Low Priority", color: "#3b82f6" },
    { value: "medium", label: "Medium Priority", color: "#f59e0b" },
    { value: "high", label: "High Priority", color: "#dc2626" },
  ];

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Task">
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="modal-icon-wrapper">
          <div className="modal-icon modal-icon-success">
            <CheckSquare size={24} />
          </div>
        </div>

        {/* Title */}
        <div className="form-group">
          <label htmlFor="task-title" className="form-label">
            Task Title <span className="form-required">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            required
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="e.g., Fix login bug, Design homepage"
            className={`form-input ${errors.title ? "form-input-error" : ""}`}
            disabled={isLoading}
            maxLength={100}
          />
          {errors.title && (
            <p className="form-error">
              <AlertCircle size={14} />
              {errors.title}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="task-description" className="form-label">
            Description
          </label>
          <textarea
            id="task-description"
            rows={4}
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Add more details about this task..."
            className="form-textarea"
            disabled={isLoading}
            maxLength={500}
          />
          <p className="form-hint">
            {formData.description?.length || 0} / 500 characters
          </p>
        </div>

        {/* Priority */}
        <div className="form-group">
          <label htmlFor="task-priority" className="form-label">
            Priority
          </label>
          <div className="priority-options">
            {priorityOptions.map((option) => (
              <label
                key={option.value}
                className={`priority-option ${
                  formData.priority === option.value
                    ? "priority-option-active"
                    : ""
                }`}
                style={
                  {
                    "--priority-color": option.color,
                  } as React.CSSProperties
                }
              >
                <input
                  type="radio"
                  name="priority"
                  value={option.value}
                  checked={formData.priority === option.value}
                  onChange={(e) =>
                    handleChange("priority", e.target.value as Priority)
                  }
                  disabled={isLoading}
                  className="priority-radio"
                />
                <span className="priority-label">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Error */}
        {errors.submit && (
          <div className="form-error-banner">
            <AlertCircle size={16} />
            {errors.submit}
          </div>
        )}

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
              "Create Task"
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
