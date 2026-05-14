import { CATEGORIES } from '../utils/constants';

export default function CategoryFilter({ value, onChange }) {
  const categories = ['All', ...CATEGORIES];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <button
          type="button"
          key={category}
          onClick={() => onChange(category)}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
            value === category
              ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink'
              : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
