import { toggleMode } from 'mode-watcher';

export { toggleMode };

export function setupThemeKeyListener(): () => void {
  const handler = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === 't') toggleMode();
  };
  window.addEventListener('keydown', handler);
  return () => window.removeEventListener('keydown', handler);
}
