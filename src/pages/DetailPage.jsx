import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProblemSummary from '../components/ProblemSummary';
import { ErrorState, LoadingState } from '../components/StatusMessage';
import { useProblems } from '../hooks/useProblems';

function BackLink() {
  return (
    <Link to="/problems" className="inline-flex items-center gap-2 text-sm font-medium text-purple no-underline hover:underline">
      <span aria-hidden="true">←</span> Back to problems
    </Link>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl bg-surface px-5 py-4">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="m-0 font-mono text-base text-primary">{value}</dd>
    </div>
  );
}

export default function DetailPage() {
  const { problemId } = useParams();
  const { status, problems, error, retry } = useProblems();
  const problem = problems.find((p) => p.id.toLowerCase() === problemId?.toLowerCase());

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 pt-10 pb-10 sm:px-8">
        <BackLink />

        {status === 'loading' && <LoadingState label="Loading problem…" />}
        {status === 'error' && <ErrorState message={error} onRetry={retry} />}

        {status === 'success' && !problem && (
          <div className="rounded-2xl border border-line p-6">
            <h1 className="m-0 text-xl font-medium text-primary">Problem not found</h1>
            <p className="mt-2 text-sm text-secondary">
              There's no problem with ID “{problemId}” in this catalog.
            </p>
          </div>
        )}

        {status === 'success' && problem && (
          <article className="flex flex-col gap-6">
            <ProblemSummary problem={problem} titleAs="h1" large />

            <dl className="m-0 flex flex-col gap-4 sm:flex-row">
              <Stat label="Contest" value={problem.contestId} />
              <Stat label="Problem index" value={problem.index} />
              <Stat label="Solved by" value={problem.solvedCount.toLocaleString()} />
            </dl>

            <p className="m-0 text-base leading-7 text-secondary">
              The full statement, input/output format and sample tests are on Codeforces. Read it there, solve it in
              your favourite language, and submit to check your answer.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={problem.url}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-56 items-center justify-center gap-5 rounded-3xl bg-action px-6 text-sm font-medium text-action-fg no-underline"
              >
                Open problem <span className="text-lg" aria-hidden="true">→</span>
              </a>
              <Link to="/problems" className="text-sm text-muted hover:text-primary">
                Back to main page
              </Link>
            </div>
          </article>
        )}
      </main>

      <Footer note="Practice catalog · Codeforces API" />
    </div>
  );
}
