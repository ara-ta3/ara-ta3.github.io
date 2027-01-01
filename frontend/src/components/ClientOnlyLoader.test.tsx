import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ClientOnlyLoader from "@/components/ClientOnlyLoader";

type DummyProps = { label: string };

const DummyComponent: React.FC<DummyProps> = ({ label }) => (
  <div>loaded: {label}</div>
);

describe("ClientOnlyLoader", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("読み込み成功後にクライアントコンポーネントを描画する", async () => {
    const loader = vi.fn(() => Promise.resolve({ default: DummyComponent }));

    render(
      <ClientOnlyLoader
        loader={loader}
        componentProps={{ label: "chart" }}
        loadingFallback={<p>読み込み中...</p>}
      />,
    );

    expect(await screen.findByText("loaded: chart")).toBeInTheDocument();
  });

  it("読み込み失敗時にエラーUIを表示し、再読み込みで復帰できる", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const loader = vi
      .fn<() => Promise<{ default: React.ComponentType<DummyProps> }>>()
      .mockRejectedValueOnce(new Error("chunk failed"))
      .mockResolvedValueOnce({ default: DummyComponent });

    render(
      <ClientOnlyLoader
        loader={loader}
        componentProps={{ label: "recovered" }}
        loadingFallback={<p>読み込み中...</p>}
        errorFallbackTitle="読み込み失敗"
      />,
    );

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("読み込み失敗")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "再読み込み" }));

    await waitFor(() => {
      expect(screen.getByText("loaded: recovered")).toBeInTheDocument();
    });
    expect(loader).toHaveBeenCalledTimes(2);
  });
});
