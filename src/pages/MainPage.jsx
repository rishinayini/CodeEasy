import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import TopicFilter from '../components/TopicFilter';
import ProblemRow from '../components/ProblemRow';
import ProblemSummary from '../components/ProblemSummary';
import { ErrorState, LoadingState } from '../components/StatusMessage';
import { useProblems } from '../hooks/useProblems';
import { filterProblems } from '../utils/filterProblems';

// Rendering thousands of rows at once is slow; search narrows it down.
const MAX_ROWS = 50;

export default function MainPage() {
  const { status, problems, error, retry } = useProblems();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');
  const [activeId, setActiveId] = useState(null);

  const filtered = useMemo(() => filterProblems(problems, query, topic), [problems, query, topic]);
  const visible = filtered.slice(0, MAX_ROWS);
  const preview = filtered.find((p) => p.id === activeId) ?? filtered[0];

  function surpriseMe() {
    const pool = filtered.length ? filtered : problems;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    navigate(`/problems/${pick.id}`);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 gap-28 px-6 pt-10 pb-5 sm:px-8 lg:pt-20">
        <section className="flex min-w-0 flex-1 flex-col gap-4" aria-label="Problem list">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <SearchBar value={query} onChange={setQuery} />
            </div>
            <button
              type="button"
              onClick={surpriseMe}
              disabled={status !== 'success'}
              className="h-10 shrink-0 cursor-pointer rounded-3xl bg-action px-4 text-xs font-medium text-action-fg disabled:cursor-not-allowed disabled:opacity-40 lg:hidden"
            >
              Surprise me
            </button>
          </div>
          <TopicFilter value={topic} onChange={setTopic} />

          {status === 'loading' && <LoadingState />}
          {status === 'error' && <ErrorState message={error} onRetry={retry} />}

          {status === 'success' && (
            <>
              <div className="flex justify-between text-xs text-muted">
                <span aria-live="polite">
                  {filtered.length} {filtered.length === 1 ? 'problem' : 'problems'}
                </span>
                {filtered.length > MAX_ROWS && <span>Showing top {MAX_ROWS} · search to narrow down</span>}
              </div>

              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted">
                  No problems match “{query}”. Try another name, tag or ID.
                </p>
              ) : (
                <ul aria-label="Problems" className="m-0 flex max-h-[520px] list-none flex-col gap-2 overflow-y-auto p-0 pr-3.5">
                  {visible.map((problem) => (
                    <ProblemRow
                      key={problem.id}
                      problem={problem}
                      active={preview?.id === problem.id}
                      onActivate={() => setActiveId(problem.id)}
                    />
                  ))}
                </ul>
              )}
            </>
          )}
        </section>

        <aside className="hidden min-w-0 flex-1 flex-col gap-6 lg:flex" aria-label="Problem preview">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={surpriseMe}
              disabled={status !== 'success'}
              className="h-10 w-36 cursor-pointer rounded-3xl bg-action px-4 text-xs font-medium text-action-fg disabled:cursor-not-allowed disabled:opacity-40"
            >
              Surprise me
            </button>
          </div>
          {preview && (
            <>
              <ProblemSummary problem={preview} />
              <p className="m-0 text-base leading-7 text-secondary">
                Solved by {preview.solvedCount.toLocaleString()} people on Codeforces. Open it to read the full
                statement and try it yourself.
              </p>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => navigate(`/problems/${preview.id}`)}
                  className="flex h-12 w-56 cursor-pointer items-center justify-center gap-5 rounded-3xl bg-action px-6 text-sm font-medium text-action-fg"
                >
                  View details <span className="text-lg" aria-hidden="true">→</span>
                </button>
              </div>
            </>
          )}
        </aside>
      </main>

      <Footer note="Practice catalog · Codeforces API" />
    </div>
  );
}
