import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  private handleRecover = () => {
    try {
      localStorage.clear();
      if ('caches' in window) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
      }
    } catch {
      // Ignore storage cleanup errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-6 text-center space-y-4 shadow-sm">
            <h2 className="text-lg font-bold text-[#0F5132]">
              তালীমুল কুরআন বালিকা দাখিল মাদ্রাসা
            </h2>
            <p className="text-sm text-slate-600">
              পৃষ্ঠাটি লোড করতে সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে রিলোড করুন।
            </p>
            <button
              onClick={this.handleRecover}
              className="px-4 py-2 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer"
            >
              পুনরায় লোড করুন / Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
