import { type PageRoute } from '../data/universityData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  compact?: boolean;
}

export function Footer({ onNavigate, compact = false }: FooterProps) {
  if (compact) {
    return (
      <footer className="border-t border-slate-200 bg-white px-4 py-2 text-center text-xs text-slate-500">
        Smart University Admin Assistant
      </footer>
    );
  }

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-slate-600 sm:text-left">
          Smart University Admin Assistant
        </p>
        <div className="flex items-center gap-6 text-sm text-slate-500">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="whitespace-nowrap transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate('chat')}
            className="whitespace-nowrap transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
          >
            Chat Assistant
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="whitespace-nowrap transition-colors hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
          >
            About
          </button>
        </div>
      </div>
    </footer>
  );
}
