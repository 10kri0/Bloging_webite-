import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Loader from '../components/Loader';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';
import { getBlogById, updateBlog } from '../services/blogService';
import BlogForm from './BlogForm';

export default function EditBlog() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogById(id)
      .then(setBlog)
      .finally(() => setLoading(false));
  }, [id]);

  async function handleUpdate({ data, thumbnailFile }) {
    const { uploadWarning } = await updateBlog({ id, data, thumbnailFile, user: currentUser });
    if (uploadWarning) toast(uploadWarning);
    toast.success(data.status === 'draft' ? 'Draft updated' : 'Blog updated');
    navigate(`/blogs/${id}`);
  }

  if (loading) return <Loader label="Loading blog" />;
  if (!blog) return <Navigate to="/404" replace />;
  if (blog.author.uid !== currentUser.uid) return <Navigate to="/dashboard" replace />;

  return (
    <section className="container-shell py-10">
      <SEO title={`Edit ${blog.title}`} description="Edit blog post." />
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold">Edit blog</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">Update your story, save as draft, or publish changes.</p>
      </div>
      <BlogForm initialValues={blog} onSubmit={handleUpdate} submitLabel="Update" />
    </section>
  );
}
