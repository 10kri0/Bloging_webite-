import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { isSampleBlogId } from '../data/sampleBlogs';
import { isBlogLiked, toggleLike } from '../services/engagementService';

export default function LikeButton({ blogId, count = 0 }) {
  const { currentUser } = useAuth();
  const [liked, setLiked] = useState(false);
  const [optimisticCount, setOptimisticCount] = useState(count);

  useEffect(() => setOptimisticCount(count), [count]);

  useEffect(() => {
    if (!currentUser) return;
    isBlogLiked(blogId, currentUser.uid).then(setLiked);
  }, [blogId, currentUser]);

  async function handleLike() {
    if (isSampleBlogId(blogId)) {
      toast('Sample posts are read-only.');
      return;
    }

    if (!currentUser) {
      toast.error('Please log in to like posts');
      return;
    }

    const next = await toggleLike(blogId, currentUser.uid);
    setLiked(next);
    setOptimisticCount((value) => value + (next ? 1 : -1));
  }

  return (
    <button type="button" className="btn-secondary" onClick={handleLike}>
      <Heart size={18} className={liked ? 'fill-coral text-coral' : ''} />
      {optimisticCount}
    </button>
  );
}
