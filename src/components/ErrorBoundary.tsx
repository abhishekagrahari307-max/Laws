import React from 'react';
import { AlertTriangle, GitBranch, RotateCcw } from 'lucide-react';
import { resolveBestGitHubDestination } from '../utils/failoverSystem';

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
      message: error?.message || 'Unexpected rendering or network error occurred.',
    };
  }

  handleSwitchToGitHub = async () => {
    const dest = await resolveBestGitHubDestination('error-boundary-recovery');
    window.location.href = dest.url;
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6">
          <div className="glass-card rounded-3xl p-8 max-w-lg text-center space-y-4">
            <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" />
            <h2 className="font-legal-serif text-2xl font-bold text-[var(--text-primary)]">
              Module Recovery &amp; GitHub Failover Guard
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {this.state.message}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] text-white text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Module Safely</span>
              </button>

              <button
                type="button"
                onClick={this.handleSwitchToGitHub}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-gold)] text-slate-950 text-xs font-bold cursor-pointer"
              >
                <GitBranch className="w-4 h-4" />
                <span>Switch to GitHub Backup Server</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
