import { useEffect } from 'react';

export default function SEO({ title, description }) {
  useEffect(() => {
    if (title) document.title = `${title} | letsknowtrue`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
  }, [description, title]);

  return null;
}
