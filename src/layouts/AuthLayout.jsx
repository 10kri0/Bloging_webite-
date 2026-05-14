import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-paper dark:bg-zinc-950 lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="hidden bg-ink p-10 text-white dark:bg-zinc-900 lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-2 font-bold text-xl">
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="8" fill="#0f172a"/>
            <path d="M7 10h3v11h6v3H7V10z" fill="#22d3ee"/>
            <path d="M17 10h3v5l4-5h4l-5 6 5 8h-4l-3.5-5.5L19 21v3h-2V10z" fill="#06b6d4"/>
            <circle cx="27" cy="9" r="3" fill="#22d3ee" opacity="0.9"/>
          </svg>
          <span><span className="text-cyan-400">lets</span><span className="text-sky-300">know</span><span className="text-teal-300">true</span></span>
        </div>
        <div>
          <p className="max-w-md font-serif text-5xl font-bold leading-tight">Discover and share stories that matter.</p>
          <p className="mt-5 max-w-md text-zinc-300">
            Authentic voices, real-time updates, rich editing — everything you need to write and read what's true.
          </p>
        </div>
        <p className="text-sm text-zinc-400">React + Firebase full-stack blog platform</p>
      </aside>
      <main className="flex items-center justify-center p-4">
        <Outlet />
      </main>
    </div>
  );
}
