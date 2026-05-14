import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';
import { createBlog } from '../services/blogService';
import { BLOG_STATUS } from '../utils/constants';
import BlogForm from './BlogForm';

export default function CreateBlog() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  async function handleCreate({ data, thumbnailFile }) {
    const { docRef, uploadWarning } = await createBlog({ data, thumbnailFile, user: currentUser });
    if (uploadWarning) toast(uploadWarning);
    toast.success(data.status === 'draft' ? 'Draft saved' : 'Blog published');
    navigate(data.status === BLOG_STATUS.DRAFT ? '/dashboard' : `/blogs/${docRef.id}`);
  }

  return (
    <section className="container-shell py-10">
      <SEO title="Create Blog" description="Create a new blog post." />
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold">Create blog</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">Write in rich text or Markdown, add a thumbnail, and publish when ready.</p>
      </div>
      <BlogForm onSubmit={handleCreate} />
    </section>
  );
}
