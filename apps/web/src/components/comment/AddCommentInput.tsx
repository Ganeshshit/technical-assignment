import { useState, FormEvent, useRef } from "react";
import { Send } from "lucide-react";
import "./add-comment-input.css";

interface AddCommentInputProps {
  onSubmit: (content: string) => Promise<void>;
  isLoading?: boolean;
}

export function AddCommentInput({ onSubmit, isLoading }: AddCommentInputProps) {
  const [content, setContent] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isLoading) return;

    try {
      await onSubmit(content.trim());
      setContent("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);

    // Auto-resize textarea
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const isDisabled = !content.trim() || isLoading;

  return (
    <form
      onSubmit={handleSubmit}
      className={`comment-form ${isFocused ? "comment-form-focused" : ""}`}
    >
      <div className="comment-input-wrapper">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleTextareaChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Write a comment... (⌘+Enter to send)"
          rows={1}
          disabled={isLoading}
          className="comment-textarea"
          maxLength={500}
        />

        <button
          type="submit"
          disabled={isDisabled}
          className="comment-submit-btn"
          title={isDisabled ? "Enter some text" : "Send comment (⌘+Enter)"}
        >
          {isLoading ? (
            <span className="comment-spinner"></span>
          ) : (
            <Send size={18} />
          )}
        </button>
      </div>

      {content.length > 0 && (
        <div className="comment-char-count">{content.length} / 500</div>
      )}
    </form>
  );
}
