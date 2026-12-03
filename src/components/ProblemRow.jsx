import { Link } from 'react-router-dom';
import { formatTag } from '../utils/filterProblems';

export default function ProblemRow({ problem, active, onActivate }) {
  return (
    <li>
      <Link
        to={`/problems/${problem.id}`}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        className={`flex h-20 items-center gap-4 rounded-2xl px-4 no-underline transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-none ${
          active ? 'bg-surface' : ''
        }`}
      >
        <span className={`w-12 shrink-0 text-xs font-medium ${active ? 'text-purple' : 'text-placeholder'}`}>
          {problem.id}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="truncate text-base font-medium text-primary">{problem.name}</span>
          <span className="truncate text-xs text-muted">
            {problem.tags.length ? problem.tags.slice(0, 3).map(formatTag).join(' · ') : 'No tags'}
          </span>
        </span>
        <span className="rounded-2xl px-2.5 py-[5px] text-xs font-medium text-yellow">{problem.rating}</span>
        <span className={`text-xl ${active ? 'text-purple' : 'text-placeholder'}`} aria-hidden="true">›</span>
      </Link>
    </li>
  );
}
