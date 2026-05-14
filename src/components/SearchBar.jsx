import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search stories' }) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input pl-11 pr-11"
        placeholder={placeholder}
        type="search"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      ) : null}
    </div>
  );
}
