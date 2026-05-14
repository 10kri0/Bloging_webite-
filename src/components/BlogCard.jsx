import { Bookmark, Clock, Heart, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DEFAULT_AVATAR } from '../utils/constants';
import { formatDate } from '../utils/formatters';

export default function BlogCard({ blog }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="card group overflow-hidden"
    >
      <Link to={`/blogs/${blog.id}`} className="block">
        <div className="aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          {blog.thumbnailUrl ? (
            <img
              src={blog.thumbnailUrl}
              alt={blog.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-skybrand via-moss to-coral text-white">
              <span className="px-6 text-center font-serif text-3xl font-bold">{blog.category}</span>
            </div>
          )}
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-skybrand dark:bg-blue-950">
            {blog.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-zinc-500">
            <Clock size={14} />
            {blog.readingTime || 1} min
          </span>
        </div>
        <Link to={`/blogs/${blog.id}`}>
          <h3 className="line-clamp-2 font-serif text-2xl font-bold leading-tight group-hover:text-skybrand">
            {blog.title}
          </h3>
        </Link>
        <p className="line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{blog.excerpt}</p>
        <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <img
              src={blog.author?.photoURL || DEFAULT_AVATAR}
              alt={blog.author?.displayName}
              className="h-9 w-9 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-semibold">{blog.author?.displayName || 'Writer'}</p>
              <p className="text-xs text-zinc-500">{formatDate(blog.createdAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <Heart size={14} /> {blog.likeCount || 0}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={14} /> {blog.commentCount || 0}
            </span>
            <span className="flex items-center gap-1">
              <Bookmark size={14} /> {blog.bookmarkCount || 0}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
