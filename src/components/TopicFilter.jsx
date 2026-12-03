import { formatTag } from '../utils/filterProblems';

export const TOPICS = ['all', 'strings', 'math', 'implementation', 'greedy', 'brute force'];

export default function TopicFilter({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
      {TOPICS.map((topic) => {
        const active = topic === value;
        return (
          <button
            key={topic}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(topic)}
            className={`cursor-pointer rounded-2xl px-3.5 py-1.5 text-xs transition-colors ${
              active ? 'bg-action font-medium text-action-fg' : 'text-secondary hover:bg-surface'
            }`}
          >
            {topic === 'all' ? 'All topics' : formatTag(topic)}
          </button>
        );
      })}
    </div>
  );
}
