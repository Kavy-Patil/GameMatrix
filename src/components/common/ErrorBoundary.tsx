import React from 'react';
import { AlertTriangle } from 'lucide-react';

/** Shows a message instead of a blank page when something in the site fails. */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div role="alert" className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-[#080a10] text-slate-100">
        <AlertTriangle className="w-10 h-10 text-amber-400 mb-4" />
        <h1 className="text-2xl font-bold font-display mb-2">Something went wrong</h1>
        <p className="text-sm text-slate-400 max-w-sm mb-6">The page could not be shown. Reloading it usually helps.</p>
        <div className="flex gap-3">
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950"
          >
            Reload Page
          </button>
          <a
            href="/"
            className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700"
          >
            Go to Home Page
          </a>
        </div>
      </div>
    );
  }
}
