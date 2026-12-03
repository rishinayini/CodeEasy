import { useEffect, useRef } from 'react';

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);

  // Press "/" anywhere to jump to search (shown as a hint in the bar).
  useEffect(() => {
    function handleKeyDown(event) {
      const tag = document.activeElement?.tagName;
      if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-12 items-center gap-3 rounded-3xl border border-line px-5 focus-within:border-purple">
      <span className="text-2xl leading-none text-muted" aria-hidden="true">⌕</span>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search problems, topics, or a problem ID"
        aria-label="Search problems"
        className="h-full flex-1 bg-transparent text-sm text-primary outline-none placeholder:text-muted"
      />
      <kbd className="font-sans text-sm text-muted" aria-hidden="true">/</kbd>
    </div>
  );
}
