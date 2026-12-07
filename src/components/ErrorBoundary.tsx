import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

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
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('ELCIVIS ErrorBoundary caught:', error);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF8F3] text-[#183F43] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-[24px] bg-[#F3EDE2] border border-[#183F43]/12 p-8 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#CF816A]/18 text-[#9E4F39] flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-serif text-2xl font-semibold text-[#183F43]">
              Something went wrong
            </h1>
            <p className="mt-2.5 text-sm text-[#3A5E62] leading-relaxed">
              We encountered an interruption while loading practice data. You can refresh below or reach us directly on WhatsApp at 08066845767.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
