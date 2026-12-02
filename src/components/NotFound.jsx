import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex items-center justify-center p-4">
      <div className="surface-card p-8 sm:p-10 max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <h1 className="text-5xl font-extrabold font-mono text-[var(--accent-text)]">404</h1>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Page Not Found</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            The route you requested does not exist or may have moved.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on-solid)] font-semibold text-sm transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
