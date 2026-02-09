import { MessageSquare } from "lucide-react";
import { CommentItem } from "./CommentItem";
import { AddCommentInput } from "./AddCommentInput";
import { Loader } from "../common/Loader";
import { useComments } from "../../hooks/useComments";
import "./comment-section.css";

interface CommentSectionProps {
  taskId: string;
}

export function CommentSection({ taskId }: CommentSectionProps) {
  const { comments, isLoading, isCreating, createComment, deleteComment } =
    useComments(taskId);

  if (isLoading) {
    return (
      <div className="comment-loading">
        <Loader size="sm" />
      </div>
    );
  }

  return (
    <div className="comment-section">
      {comments.length === 0 ? (
        <div className="comment-empty">
          <div className="comment-empty-icon">
            <MessageSquare size={32} />
          </div>
          <p className="comment-empty-text">No comments yet</p>
          <p className="comment-empty-subtext">
            Be the first to share your thoughts!
          </p>
        </div>
      ) : (
        <div className="comment-list">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onDelete={deleteComment}
            />
          ))}
        </div>
      )}

      <AddCommentInput onSubmit={createComment} isLoading={isCreating} />
    </div>
  );
}
