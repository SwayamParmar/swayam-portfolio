import { LuMoon, LuSun } from 'react-icons/lu';
import { useTheme } from '../../theme/ThemeProvider';
import cn from '../../lib/cn';

/**
 * Minimal monochrome theme toggle button.
 */
export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex items-center justify-center rounded-md border border-line bg-card p-2 text-content-muted transition-colors duration-200 hover:border-line-strong hover:text-content-strong',
        className
      )}
    >
      {isDark ? <LuSun className="h-4 w-4" aria-hidden="true" /> : <LuMoon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
