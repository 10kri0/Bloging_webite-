import DOMPurify from 'dompurify';
import { Edit, Eye, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import BookmarkButton from '../components/BookmarkButton';
import CommentSection from '../components/CommentSection';
import LikeButton from '../components/LikeButton';
import Loader from '../components/Loader';
import SEO from '../components/SEO';
import ShareButtons from '../components/ShareButtons';
import { useAuth } from '../context/AuthContext';
import { isSampleBlogId } from '../data/sampleBlogs';
import { deleteBlog, getBlogById, recordView } from '../services/blogService';
import { DEFAULT_AVATAR } from '../utils/constants';
import { formatDate } from '../utils/formatters';

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, isAdmin } = useAuth();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogById(id)
      .then(setBlog)
      .finally(() => setLoading(false));
    recordView(id).catch(() => {});
  }, [id]);

  async function handleDelete() {
    if (!window.confirm('Delete this blog permanently?')) return;
    await deleteBlog(id, currentUser);
    toast.success('Blog deleted');
    navigate('/dashboard');
  }

  if (loading) return <Loader label="Loading story" />;
  if (!blog) return <Navigate to="/404" replace />;

  const canManage = currentUser?.uid === blog.author.uid || isAdmin;
  const samplePost = isSampleBlogId(id);
  const sanitizedContent = DOMPurify.sanitize(blog.content);

  return (
    <article className="container-shell max-w-4xl py-10">
      <SEO title={blog.title} description={blog.excerpt} />
      <div className="mb-8">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-skybrand dark:bg-blue-950">{blog.category}</span>
        <h1 className="mt-5 font-serif text-4xl font-bold leading-tight md:text-6xl">{blog.title}</h1>
        <p className="mt-5 text-xl leading-8 text-zinc-600 dark:text-zinc-300">{blog.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <img src={blog.author?.photoURL || DEFAULT_AVATAR} alt={blog.author?.displayName} className="h-12 w-12 rounded-full object-cover" />
            <div>
              <p className="font-semibold">{blog.author?.displayName || 'Writer'}</p>
              <p className="text-sm text-zinc-500">
                {formatDate(blog.createdAt)} · {blog.readingTime || 1} min read
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <LikeButton blogId={id} count={blog.likeCount} />
            <BookmarkButton blogId={id} />
            <ShareButtons title={blog.title} />
          </div>
        </div>
      </div>

      {blog.thumbnailUrl ? <img src={blog.thumbnailUrl} alt={blog.title} className="mb-8 aspect-video w-full rounded-lg object-cover" /> : null}

      <div className="prose-blog" dangerouslySetInnerHTML={{ __html: sanitizedContent }} />

      <div className="mt-8 flex items-center gap-4 text-sm text-zinc-500">
        <span className="flex items-center gap-1">
          <Eye size={16} />
          {blog.viewCount || 0} views
        </span>
        {blog.tags?.map((tag) => (
          <span key={tag} className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
            #{tag}
          </span>
        ))}
      </div>

      {canManage && !samplePost ? (
        <div className="mt-8 flex gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <Link to={`/edit/${id}`} className="btn-secondary">
            <Edit size={17} />
            Edit
          </Link>
          <button type="button" onClick={handleDelete} className="btn-secondary text-red-600">
            <Trash2 size={17} />
            Delete
          </button>
        </div>
      ) : null}

      <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <CommentSection blogId={id} />
      </div>
    </article>
  );
}
