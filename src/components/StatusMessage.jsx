export function LoadingState({ label = 'Loading problems…' }) {
  return (
    <div role="status" className="flex flex-col gap-2" aria-live="polite">
      <span className="sr-only">{label}</span>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-2xl bg-surface" />
      ))}
      <p className="mt-2 text-xs text-muted">{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="rounded-2xl border border-line p-6">
      <p className="text-base font-medium text-primary">Couldn't load problems</p>
      <p className="mt-1 text-sm text-secondary">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 h-10 cursor-pointer rounded-3xl bg-action px-5 text-xs font-medium text-action-fg"
        >
          Try again
        </button>
      )}
    </div>
  );
}
