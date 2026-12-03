import { useTheme } from '../context/ThemeContext';

// Apple-style pill switch from the Figma design (purple when on).
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <label className="inline-flex cursor-pointer items-center gap-3 text-xs text-muted select-none">
      Dark mode
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode"
        onClick={toggleTheme}
        className={`flex h-8 w-12 items-center rounded-2xl p-[3px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple ${
          isDark ? 'bg-purple' : 'bg-track'
        }`}
      >
        <span
          className={`size-[26px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.18)] transition-transform ${
            isDark ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </button>
    </label>
  );
}
