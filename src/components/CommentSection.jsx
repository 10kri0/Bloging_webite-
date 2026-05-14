import { MessageSquare, Trash2 } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { isSampleBlogId } from '../data/sampleBlogs';
import { useComments } from '../hooks/useComments';
import { addComment, deleteComment } from '../services/engagementService';
import { formatDate } from '../utils/formatters';

export default function CommentSection({ blogId }) {
  const { currentUser, isAdmin } = useAuth();
  const samplePost = isSampleBlogId(blogId);
  const { comments } = useComments(blogId);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (samplePost) {
      toast('Sample posts are read-only.');
      return;
    }

    if (!currentUser) {
      toast.error('Please log in to comment');
      return;
    }
    if (text.trim().length < 2) return;

    setSubmitting(true);
    try {
      await addComment(blogId, currentUser, text);
      setText('');
      toast.success('Comment posted');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(commentId) {
    await deleteComment(commentId, blogId);
    toast.success('Comment deleted');
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageSquare size={20} />
        <h2 className="font-serif text-2xl font-bold">Comments</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="input min-h-28"
          placeholder={currentUser ? 'Join the conversation' : 'Log in to comment'}
          disabled={!currentUser || samplePost}
        />
        <button type="submit" className="btn-primary" disabled={submitting || !currentUser || samplePost}>
          {submitting ? 'Posting...' : 'Post comment'}
        </button>
      </form>

      {samplePost ? <p className="text-sm text-zinc-500">Sample posts are read-only. Publish your own story to enable comments.</p> : null}

      <div className="space-y-4">
        {comments.map((comment) => {
          const canDelete = currentUser?.uid === comment.author.uid || isAdmin;
          return (
            <article key={comment.id} className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{comment.author.displayName}</p>
                  <p className="text-xs text-zinc-500">{formatDate(comment.createdAt)}</p>
                </div>
                {canDelete ? (
                  <button
                    type="button"
                    className="rounded-full p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
                    onClick={() => handleDelete(comment.id)}
                    aria-label="Delete comment"
                  >
                    <Trash2 size={16} />
                  </button>
                ) : null}
              </div>
              <p className="mt-3 text-zinc-700 dark:text-zinc-300">{comment.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
