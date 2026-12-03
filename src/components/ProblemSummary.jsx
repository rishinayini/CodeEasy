import { formatTag } from '../utils/filterProblems';

const TAG_COLORS = ['text-purple', 'text-blue', 'text-green'];

// Shared by the main-page preview and the detail page.
export default function ProblemSummary({ problem, titleAs: Title = 'h2', large = false }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-medium tracking-widest text-muted">PROBLEM</span>
        <span className="font-mono text-xs text-purple">CODEFORCES / {problem.id}</span>
      </div>
      <Title className={`m-0 font-medium text-primary ${large ? 'text-4xl sm:text-5xl' : 'text-4xl'}`}>
        {problem.name}
      </Title>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Rating and tags">
        <li className="rounded-2xl bg-surface px-3 py-1.5 text-xs text-yellow">{problem.rating} rating</li>
        {problem.tags.map((tag, i) => (
          <li key={tag} className={`rounded-2xl bg-surface px-3 py-1.5 text-xs ${TAG_COLORS[i % TAG_COLORS.length]}`}>
            {formatTag(tag)}
          </li>
        ))}
      </ul>
    </div>
  );
}
