import { Bookmark } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { isSampleBlogId } from '../data/sampleBlogs';
import { isBlogBookmarked, toggleBookmark } from '../services/engagementService';

export default function BookmarkButton({ blogId }) {
  const { currentUser } = useAuth();
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    isBlogBookmarked(blogId, currentUser.uid).then(setBookmarked);
  }, [blogId, currentUser]);

  async function handleBookmark() {
    if (isSampleBlogId(blogId)) {
      toast('Sample posts are read-only.');
      return;
    }

    if (!currentUser) {
      toast.error('Please log in to bookmark posts');
      return;
    }

    const next = await toggleBookmark(blogId, currentUser.uid);
    setBookmarked(next);
    toast.success(next ? 'Saved to bookmarks' : 'Removed from bookmarks');
  }

  return (
    <button type="button" className="btn-secondary h-10 w-10 px-0" onClick={handleBookmark} aria-label="Bookmark post">
      <Bookmark size={18} className={bookmarked ? 'fill-skybrand text-skybrand' : ''} />
    </button>
  );
}
