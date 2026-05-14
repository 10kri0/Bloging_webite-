import { Menu, PenSquare, Search, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard', protected: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    toast.success('Logged out');
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-paper/90 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/85">
      <nav className="container-shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 font-bold tracking-tight text-2xl">
          {/* LKT Logo Badge */}
          <span
            style={{
              background: 'linear-gradient(135deg, #06b6d4, #0ea5e9, #14b8a6)',
              borderRadius: '10px',
              padding: '6px 10px',
              fontSize: '15px',
              fontWeight: 900,
              color: '#fff',
              letterSpacing: '0.05em',
              lineHeight: 1,
              display: 'inline-block',
              boxShadow: '0 0 12px rgba(6,182,212,0.45)',
            }}
          >
            LKT
          </span>
          <span className="hidden sm:inline">
            <span className="text-cyan-500">lets</span><span className="text-sky-400">know</span><span className="text-teal-400">true</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems
            .filter((item) => !item.protected || currentUser)
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold ${
                    isActive ? 'bg-zinc-100 text-ink dark:bg-zinc-800 dark:text-white' : 'text-zinc-600 dark:text-zinc-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link to="/?focus=search" className="btn-secondary h-10 w-10 px-0" aria-label="Search">
            <Search size={18} />
          </Link>
          <ThemeToggle />
          {currentUser ? (
            <>
              <Link to="/create" className="btn-primary">
                <PenSquare size={17} />
                Write
              </Link>
              <Link to="/profile" className="btn-secondary h-10 w-10 px-0" aria-label="Profile">
                <User size={18} />
              </Link>
              <button type="button" onClick={handleLogout} className="btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Log in
              </Link>
              <Link to="/signup" className="btn-primary">
                Start writing
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button type="button" className="btn-secondary h-10 w-10 px-0" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-zinc-200 bg-paper px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 md:hidden">
          <div className="flex flex-col gap-2">
            <Link to="/" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-semibold">
              Home
            </Link>
            {currentUser ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-semibold">
                  Dashboard
                </Link>
                <Link to="/create" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-semibold">
                  Create Blog
                </Link>
                <Link to="/profile" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-semibold">
                  Profile
                </Link>
                <button type="button" onClick={handleLogout} className="rounded-lg px-3 py-2 text-left font-semibold">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-semibold">
                  Log in
                </Link>
                <Link to="/signup" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 font-semibold">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
