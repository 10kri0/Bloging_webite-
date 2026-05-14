import { useMemo, useState } from 'react';
import ReactQuill from 'react-quill-new';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

export default function RichTextEditor({ value, onChange }) {
  const [mode, setMode] = useState('rich');

  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image', 'code-block'],
        ['clean'],
      ],
    }),
    [],
  );

  function handleMarkdownChange(markdown) {
    const html = DOMPurify.sanitize(marked.parse(markdown));
    onChange(html);
  }

  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-full border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
        {['rich', 'markdown'].map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setMode(item)}
            className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${
              mode === item ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'text-zinc-500 dark:text-zinc-300'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      {mode === 'rich' ? (
        <ReactQuill theme="snow" value={value} onChange={onChange} modules={modules} />
      ) : (
        <textarea
          className="input min-h-72 font-mono"
          placeholder="# Start writing in Markdown"
          onChange={(event) => handleMarkdownChange(event.target.value)}
        />
      )}
    </div>
  );
}
