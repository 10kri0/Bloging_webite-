import { Copy, Facebook, Linkedin, Twitter } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ShareButtons({ title }) {
  const url = window.location.href;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    toast.success('Link copied');
  }

  return (
    <div className="flex items-center gap-2">
      <a className="btn-secondary h-10 w-10 px-0" href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer" aria-label="Share on X">
        <Twitter size={17} />
      </a>
      <a className="btn-secondary h-10 w-10 px-0" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn">
        <Linkedin size={17} />
      </a>
      <a className="btn-secondary h-10 w-10 px-0" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook">
        <Facebook size={17} />
      </a>
      <button type="button" className="btn-secondary h-10 w-10 px-0" onClick={copyLink} aria-label="Copy link">
        <Copy size={17} />
      </button>
    </div>
  );
}
