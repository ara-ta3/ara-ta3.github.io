import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ErrorBoundary from "@/components/ErrorBoundary";

const ThrowingChild: React.FC<{ shouldThrow: boolean }> = ({ shouldThrow }) => {
  if (shouldThrow) {
    throw new Error("boom");
  }
  return <p>正常に表示されました</p>;
};

describe("ErrorBoundary", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("子コンポーネントがエラーを投げたときにフォールバックUIを表示し、再試行で復帰できる", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    let shouldThrow = true;
    const DynamicChild: React.FC = () => (
      <ThrowingChild shouldThrow={shouldThrow} />
    );

    render(
      <ErrorBoundary fallbackTitle="カスタムエラー見出し">
        <DynamicChild />
      </ErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("カスタムエラー見出し")).toBeInTheDocument();

    shouldThrow = false;
    fireEvent.click(screen.getByRole("button", { name: "再試行" }));

    expect(screen.getByText("正常に表示されました")).toBeInTheDocument();
  });
});
