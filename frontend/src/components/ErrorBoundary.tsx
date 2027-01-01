import React from "react";

type ErrorBoundaryProps = {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackDescription?: string;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error("ErrorBoundary caught an error", error, info);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false });
  };

  override render(): React.ReactNode {
    if (this.state.hasError) {
      const {
        fallbackTitle = "表示中にエラーが発生しました",
        fallbackDescription = "一時的な問題が発生した可能性があります。再試行するか、ページを再読み込みしてください。",
      } = this.props;

      return (
        <div
          role="alert"
          className="my-4 rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-900"
        >
          <p className="font-semibold">{fallbackTitle}</p>
          <p className="mt-2 text-sm text-red-700">{fallbackDescription}</p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
          >
            再試行
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
