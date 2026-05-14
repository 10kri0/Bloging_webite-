import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import SEO from '../components/SEO';
import { BlogCardSkeleton } from '../components/Skeleton';
import { useBlogs, useTrendingBlogs } from '../hooks/useBlogs';

export default function Home() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const searchRef = useRef(null);
  const { blogs, loading, error, hasMore, loadMore } = useBlogs({ category, search });
  const { blogs: trending } = useTrendingBlogs(4);

  useEffect(() => {
    if (searchParams.get('focus') === 'search') {
      searchRef.current?.focus();
    }
  }, [searchParams]);

  return (
    <>
      <SEO title="Home" description="Read, write, and discover stories on letsknowtrue." />
      <section className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 px-3 py-1 text-sm font-semibold text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
              <Sparkles size={15} />
              Real-time publishing for modern writers
            </div>
            <h1 className="max-w-3xl font-serif text-5xl font-bold leading-tight md:text-7xl">
              Ideas worth reading, tools worth writing with.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Discover thoughtful stories, follow emerging topics, and publish polished posts with images, rich formatting, comments, likes, and bookmarks.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/create" className="btn-primary">
                Start writing <ArrowRight size={18} />
              </Link>
              <a href="#stories" className="btn-secondary">
                Explore stories
              </a>
            </div>
          </div>
          <aside className="rounded-lg border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/70">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp size={20} className="text-coral" />
              <h2 className="font-serif text-2xl font-bold">Trending now</h2>
            </div>
            <div className="space-y-4">
              {trending.length ? (
                trending.map((blog, index) => (
                  <Link key={blog.id} to={`/blogs/${blog.id}`} className="grid grid-cols-[2rem_1fr] gap-3 rounded-lg p-2 hover:bg-white dark:hover:bg-zinc-800">
                    <span className="font-serif text-2xl font-bold text-zinc-300">0{index + 1}</span>
                    <span>
                      <span className="line-clamp-2 font-semibold">{blog.title}</span>
                      <span className="text-xs text-zinc-500">{blog.likeCount || 0} likes</span>
                    </span>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-zinc-500">Trending posts will appear after readers start liking stories.</p>
              )}
            </div>
          </aside>
        </div>
      </section>

      <section id="stories" className="container-shell py-10">
        <div className="grid gap-4 md:grid-cols-[1fr_2fr] md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold">Latest stories</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-300">Search and filter real-time posts from Firestore.</p>
          </div>
          <div ref={searchRef}>
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>

        <div className="mt-6">
          <CategoryFilter value={category} onChange={setCategory} />
        </div>

        {error ? <p className="mt-8 rounded-lg bg-red-50 p-4 text-red-700 dark:bg-red-950 dark:text-red-200">{error}</p> : null}

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => <BlogCardSkeleton key={index} />)
            : blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
        </div>

        {!loading && !blogs.length ? (
          <div className="mt-12 rounded-lg border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
            <h3 className="font-serif text-2xl font-bold">No stories found</h3>
            <p className="mt-2 text-zinc-500">Try a different search or category.</p>
          </div>
        ) : null}

        {!loading && hasMore ? (
          <div className="mt-10 flex justify-center">
            <button type="button" className="btn-secondary" onClick={loadMore}>
              Load more
            </button>
          </div>
        ) : null}
      </section>
    </>
  );
}
