import { ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import { useBlogs } from '../hooks/useBlogs';

export default function Admin() {
  const { blogs } = useBlogs({ pageSize: 50 });

  return (
    <section className="container-shell py-10">
      <SEO title="Admin" description="Admin panel for blog moderation." />
      <div className="mb-8 flex items-center gap-3">
        <ShieldCheck size={28} className="text-skybrand" />
        <div>
          <h1 className="font-serif text-4xl font-bold">Admin panel</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-300">Moderation overview for published stories.</p>
        </div>
      </div>
      <div className="card overflow-hidden">
        <div className="grid grid-cols-[1fr_8rem_8rem] border-b border-zinc-200 px-4 py-3 text-sm font-bold text-zinc-500 dark:border-zinc-800">
          <span>Title</span>
          <span>Likes</span>
          <span>Comments</span>
        </div>
        {blogs.map((blog) => (
          <div key={blog.id} className="grid grid-cols-[1fr_8rem_8rem] border-b border-zinc-100 px-4 py-3 text-sm dark:border-zinc-800">
            <span className="font-semibold">{blog.title}</span>
            <span>{blog.likeCount || 0}</span>
            <span>{blog.commentCount || 0}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
