import { BarChart3, Bookmark, Eye, Heart, MessageCircle, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import Loader from '../components/Loader';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';
import { useUserBlogs } from '../hooks/useBlogs';
import { formatDate } from '../utils/formatters';

export default function Dashboard() {
  const { currentUser, profile } = useAuth();
  const { blogs, loading } = useUserBlogs(currentUser.uid);

  const stats = blogs.reduce(
    (acc, blog) => ({
      views: acc.views + (blog.viewCount || 0),
      likes: acc.likes + (blog.likeCount || 0),
      comments: acc.comments + (blog.commentCount || 0),
      bookmarks: acc.bookmarks + (blog.bookmarkCount || 0),
    }),
    { views: 0, likes: 0, comments: 0, bookmarks: 0 },
  );

  if (loading) return <Loader label="Loading dashboard" />;

  return (
    <section className="container-shell py-10">
      <SEO title="Dashboard" description="Manage your blog posts and analytics." />
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl font-bold">Dashboard</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-300">Welcome back, {profile?.displayName || currentUser.displayName || 'Writer'}.</p>
        </div>
        <Link to="/create" className="btn-primary">
          <Plus size={18} />
          New story
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Posts" value={blogs.length} icon={<BarChart3 size={18} />} />
        <Stat label="Views" value={stats.views} icon={<Eye size={18} />} />
        <Stat label="Likes" value={stats.likes} icon={<Heart size={18} />} />
        <Stat label="Comments" value={stats.comments} icon={<MessageCircle size={18} />} />
        <Stat label="Bookmarks" value={stats.bookmarks} icon={<Bookmark size={18} />} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <h2 className="mb-4 font-serif text-2xl font-bold">Your blogs</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
          {!blogs.length ? (
            <div className="rounded-lg border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
              <h3 className="font-serif text-2xl font-bold">Your first story is waiting</h3>
              <p className="mt-2 text-zinc-500">Draft, publish, and manage posts from here.</p>
            </div>
          ) : null}
        </div>

        <aside className="card h-fit p-5">
          <h2 className="font-serif text-2xl font-bold">Recent activity</h2>
          <div className="mt-4 space-y-4">
            {blogs.slice(0, 5).map((blog) => (
              <Link key={blog.id} to={`/blogs/${blog.id}`} className="block rounded-lg p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800">
                <p className="line-clamp-2 font-semibold">{blog.title}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  {blog.status} · updated {formatDate(blog.updatedAt)}
                </p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between text-zinc-500">
        <span className="text-sm font-semibold">{label}</span>
        {icon}
      </div>
      <p className="mt-3 text-3xl font-bold">{value}</p>
    </div>
  );
}
