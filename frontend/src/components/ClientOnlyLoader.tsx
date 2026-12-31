import React, { useCallback, useEffect, useState } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";

type ClientOnlyLoaderProps<P extends object> = {
  loader: () => Promise<{ default: React.ComponentType<P> }>;
  componentProps: P;
  loadingFallback: React.ReactNode;
  errorFallbackTitle?: string;
  renderError?: (retry: () => void) => React.ReactNode;
};

type LoadState<P extends object> =
  | { status: "loading" }
  | { status: "loaded"; Component: React.ComponentType<P> }
  | { status: "error" };

function ClientOnlyLoader<P extends object>({
  loader,
  componentProps,
  loadingFallback,
  errorFallbackTitle = "コンポーネントの読み込みに失敗しました",
  renderError,
}: ClientOnlyLoaderProps<P>): React.ReactElement {
  const [state, setState] = useState<LoadState<P>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    let mounted = true;

    const load = async () => {
      try {
        const module = await loader();
        if (mounted) {
          setState({ status: "loaded", Component: module.default });
        }
      } catch (error: unknown) {
        console.error("Failed to load client component", error);
        if (mounted) {
          setState({ status: "error" });
        }
      }
    };

    void load();

    return () => {
      mounted = false;
    };
  }, [loader, attempt]);

  if (state.status === "loading") {
    return <>{loadingFallback}</>;
  }

  if (state.status === "error") {
    if (renderError) {
      return <>{renderError(retry)}</>;
    }
    return (
      <div
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-sm text-red-800"
      >
        <p>{errorFallbackTitle}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-3 rounded-md bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800"
        >
          再読み込み
        </button>
      </div>
    );
  }

  const LoadedComponent = state.Component;
  return (
    <ErrorBoundary fallbackTitle={errorFallbackTitle}>
      <LoadedComponent {...componentProps} />
    </ErrorBoundary>
  );
}

export default ClientOnlyLoader;
