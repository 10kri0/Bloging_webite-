import { Save, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import RichTextEditor from '../components/RichTextEditor';
import { BLOG_STATUS, CATEGORIES } from '../utils/constants';
import { generateTitleIdeas, summarizeDraft } from '../utils/aiHelpers';
import { getFirebaseErrorMessage } from '../utils/firebaseErrors';

const initialState = {
  title: '',
  excerpt: '',
  category: CATEGORIES[0],
  content: '',
  tags: '',
  status: BLOG_STATUS.PUBLISHED,
  thumbnailUrl: '',
};

export default function BlogForm({ initialValues, onSubmit, submitLabel = 'Publish' }) {
  const [form, setForm] = useState({ ...initialState, ...initialValues, tags: initialValues?.tags?.join(', ') || '' });
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [preview, setPreview] = useState(initialValues?.thumbnailUrl || '');
  const [savingAction, setSavingAction] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleFile(event) {
    const file = event.target.files?.[0];
    setThumbnailFile(file || null);
    setPreview(file ? URL.createObjectURL(file) : form.thumbnailUrl);
  }

  function validate(status) {
    const plainContent = form.content.replace(/<[^>]*>/g, '').trim();

    if (status === BLOG_STATUS.DRAFT) {
      if (!form.title.trim() && !plainContent) return 'Add a title or some content before saving a draft.';
      return '';
    }

    if (form.title.trim().length < 6) return 'Title must be at least 6 characters.';
    if (!form.category) return 'Choose a category.';
    if (plainContent.length < 40) return 'Content must be at least 40 characters.';
    return '';
  }

  async function handleSubmit(event, status = BLOG_STATUS.PUBLISHED) {
    event.preventDefault();
    if (savingAction) return;

    const validation = validate(status);
    if (validation) {
      toast.error(validation);
      return;
    }

    setSavingAction(status);
    try {
      await onSubmit({
        data: {
          ...form,
          status,
          tags: form.tags
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean),
        },
        thumbnailFile,
      });
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    } finally {
      setSavingAction('');
    }
  }

  function applySummary() {
    const summary = summarizeDraft(form.content);
    if (!summary) {
      toast.error('Write some content first');
      return;
    }
    setForm((current) => ({ ...current, excerpt: summary }));
    toast.success('Summary added');
  }

  function applyTitleIdea() {
    const [title] = generateTitleIdeas(form.content);
    setForm((current) => ({ ...current, title }));
    toast.success('Title idea generated');
  }

  return (
    <form className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]" onSubmit={(event) => handleSubmit(event, BLOG_STATUS.PUBLISHED)}>
      <div className="min-w-0 space-y-6">
        <div>
          <label className="label" htmlFor="title">
            Title
          </label>
          <input id="title" name="title" className="input mt-2 text-lg font-semibold" value={form.title} onChange={updateField} placeholder="Write a clear, specific headline" />
        </div>

        <div>
          <label className="label">Content</label>
          <div className="mt-2">
            <RichTextEditor value={form.content} onChange={(content) => setForm((current) => ({ ...current, content }))} />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="excerpt">
            Excerpt
          </label>
          <textarea id="excerpt" name="excerpt" className="input mt-2 min-h-28" value={form.excerpt} onChange={updateField} placeholder="A short summary for cards and SEO" />
        </div>
      </div>

      <aside className="min-w-0 space-y-5">
        <div className="card p-5">
          <h2 className="font-serif text-xl font-bold">Publish settings</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label className="label" htmlFor="category">
                Category
              </label>
              <select id="category" name="category" className="input mt-2" value={form.category} onChange={updateField}>
                {CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="tags">
                Tags
              </label>
              <input id="tags" name="tags" className="input mt-2" value={form.tags} onChange={updateField} placeholder="react, firebase, ux" />
            </div>
            <div>
              <label className="label" htmlFor="thumbnail">
                Thumbnail
              </label>
              <input id="thumbnail" type="file" accept="image/*" className="mt-2 block w-full max-w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-white dark:file:bg-white dark:file:text-ink" onChange={handleFile} />
              {preview ? <img src={preview} alt="Thumbnail preview" className="mt-3 aspect-video w-full rounded-lg object-cover" /> : null}
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="flex items-center gap-2 font-serif text-xl font-bold">
            <Sparkles size={18} className="text-coral" />
            AI assists
          </h2>
          <div className="mt-4 grid gap-2">
            <button type="button" className="btn-secondary justify-start" onClick={applyTitleIdea}>
              Generate title
            </button>
            <button type="button" className="btn-secondary justify-start" onClick={applySummary}>
              Summarize draft
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button type="button" className="btn-secondary flex-1" disabled={Boolean(savingAction)} onClick={(event) => handleSubmit(event, BLOG_STATUS.DRAFT)}>
            <Save size={17} />
            {savingAction === BLOG_STATUS.DRAFT ? 'Saving...' : 'Draft'}
          </button>
          <button type="submit" className="btn-primary flex-1" disabled={Boolean(savingAction)}>
            <Send size={17} />
            {savingAction === BLOG_STATUS.PUBLISHED ? 'Saving...' : submitLabel}
          </button>
        </div>
      </aside>
    </form>
  );
}
