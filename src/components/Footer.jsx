import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="container-shell grid gap-8 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="36" height="36" rx="8" fill="#0f172a"/>
              <path d="M7 10h3v11h6v3H7V10z" fill="#22d3ee"/>
              <path d="M17 10h3v5l4-5h4l-5 6 5 8h-4l-3.5-5.5L19 21v3h-2V10z" fill="#06b6d4"/>
              <circle cx="27" cy="9" r="3" fill="#22d3ee" opacity="0.9"/>
            </svg>
            <span><span className="text-cyan-500">lets</span><span className="text-sky-400">know</span><span className="text-teal-400">true</span></span>
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            A modern blog platform for discovering and sharing truthful stories — powered by React and Firebase.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-500">Platform</h3>
          <div className="mt-3 grid gap-2 text-sm">
            <Link to="/">Stories</Link>
            <Link to="/create">Write</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-500">Built with</h3>
          <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            React, Vite, Firebase, Tailwind CSS, React Router, Framer Motion, React Quill, and React Hot Toast.
          </p>
        </div>
      </div>
    </footer>
  );
}
