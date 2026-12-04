import React from 'react';
import { AlertTriangle, Bug, RotateCcw } from 'lucide-react';
import { buildErrorReportUrl } from '../data/catalogMeta';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6" role="alert">
          <div className="glass-card rounded-3xl p-8 max-w-lg text-center space-y-4">
            <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" aria-hidden="true" />
            <h2 className="font-legal-serif text-2xl font-bold text-[var(--text-primary)]">
              Module Recovery
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {this.state.message}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  window.location.reload();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reload Application</span>
              </button>

              <a
                href={buildErrorReportUrl('Runtime Error Boundary', this.state.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-bold"
              >
                <Bug className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
                <span>Report Issue on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
