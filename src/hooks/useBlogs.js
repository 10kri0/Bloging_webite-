import { useEffect, useMemo, useState } from 'react';
import { onSnapshot } from 'firebase/firestore';
import { sampleBlogs } from '../data/sampleBlogs';
import { categoryBlogsQuery, publishedBlogsQuery, trendingBlogsQuery, userBlogsQuery } from '../services/blogService';
import { stripHtml } from '../utils/formatters';

function mapSnapshot(snapshot) {
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

function timestampMillis(value) {
  if (!value) return 0;
  if (value.toMillis) return value.toMillis();
  if (value.toDate) return value.toDate().getTime();
  return new Date(value).getTime();
}

function sortByNewest(blogs) {
  return [...blogs].sort((first, second) => timestampMillis(second.createdAt) - timestampMillis(first.createdAt));
}

function sortByTrending(blogs) {
  return [...blogs].sort((first, second) => {
    const scoreA = (first.likeCount || 0) * 3 + (first.commentCount || 0) * 2 + (first.viewCount || 0);
    const scoreB = (second.likeCount || 0) * 3 + (second.commentCount || 0) * 2 + (second.viewCount || 0);
    return scoreB - scoreA || timestampMillis(second.createdAt) - timestampMillis(first.createdAt);
  });
}

export function useBlogs({ category = 'All', search = '', pageSize = 12 } = {}) {
  const [limitCount, setLimitCount] = useState(pageSize);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    const firestoreQuery =
      category && category !== 'All' ? categoryBlogsQuery(category, limitCount) : publishedBlogsQuery(limitCount);

    const unsubscribe = onSnapshot(
      firestoreQuery,
      (snapshot) => {
        const nextBlogs = mapSnapshot(snapshot);
        setBlogs(sortByNewest(nextBlogs.length ? nextBlogs : sampleBlogs));
        setLoading(false);
      },
      (err) => {
        console.warn(err);
        setError('');
        setBlogs(sortByNewest(sampleBlogs));
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [category, limitCount]);

  const filteredBlogs = useMemo(() => {
    const term = search.trim().toLowerCase();
    const categoryBlogs = category && category !== 'All' ? blogs.filter((blog) => blog.category === category) : blogs;
    if (!term) return categoryBlogs.slice(0, limitCount);

    return categoryBlogs
      .filter((blog) =>
        [blog.title, blog.excerpt, blog.category, stripHtml(blog.content)]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(term),
      )
      .slice(0, limitCount);
  }, [blogs, category, limitCount, search]);

  return {
    blogs: filteredBlogs,
    loading,
    error,
    hasMore: blogs.length >= limitCount,
    loadMore: () => setLimitCount((value) => value + pageSize),
  };
}

export function useTrendingBlogs(limitCount = 6) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(trendingBlogsQuery(limitCount), (snapshot) => {
      const nextBlogs = mapSnapshot(snapshot);
      setBlogs(sortByTrending(nextBlogs.length ? nextBlogs : sampleBlogs).slice(0, limitCount));
      setLoading(false);
    });

    return unsubscribe;
  }, [limitCount]);

  return { blogs, loading };
}

export function useUserBlogs(uid) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!uid) {
      setBlogs([]);
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onSnapshot(
      userBlogsQuery(uid),
      (snapshot) => {
        setBlogs(sortByNewest(mapSnapshot(snapshot)));
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [uid]);

  return { blogs, loading, error };
}
