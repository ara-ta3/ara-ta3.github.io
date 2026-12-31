import React from "react";
import ClientOnlyLoader from "@/components/ClientOnlyLoader";
import type { SwimmingYearSummary } from "@/domains/hobbies/swimming";

type Props = {
  yearly: readonly SwimmingYearSummary[];
};

const loadSwimmingDistanceChart = () =>
  import("@/components/hobbies/SwimmingDistanceChart.client");

const SwimmingDistanceChart: React.FC<Props> = (props) => (
  <ClientOnlyLoader
    loader={loadSwimmingDistanceChart}
    componentProps={props}
    errorFallbackTitle="水泳グラフの読み込みに失敗しました"
    loadingFallback={
      <div className="flex h-[340px] items-center justify-center text-sm text-secondary-500">
        グラフを読み込み中です…
      </div>
    }
    renderError={(retry) => (
      <div
        role="alert"
        className="flex h-[340px] flex-col items-center justify-center gap-3 text-sm text-secondary-500"
      >
        <p>グラフを読み込めませんでした。ページを再読み込みしてください。</p>
        <button
          type="button"
          onClick={retry}
          className="rounded-md bg-primary-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-700"
        >
          再読み込み
        </button>
      </div>
    )}
  />
);

export default SwimmingDistanceChart;
