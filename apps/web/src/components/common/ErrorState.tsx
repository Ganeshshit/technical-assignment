import { AlertTriangle } from "lucide-react";
import "./error-state.css";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = "Something went wrong",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="error-container">
      <AlertTriangle className="error-icon" />

      <h3 className="error-title">Oops!</h3>

      <p className="error-message">{message}</p>

      {onRetry && (
        <button className="error-button" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
