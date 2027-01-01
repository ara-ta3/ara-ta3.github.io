import React from "react";
import ClientOnlyLoader from "@/components/ClientOnlyLoader";
import type { MonthlyStat } from "@/domains/articles/types";

type Props = {
  stats: MonthlyStat[];
};

const loadMonthlyArticleChart = () =>
  import("@/components/articles/MonthlyArticleChart.client");

const MonthlyArticleChart: React.FC<Props> = (props) => (
  <ClientOnlyLoader
    loader={loadMonthlyArticleChart}
    componentProps={props}
    errorFallbackTitle="月別推移チャートの読み込みに失敗しました"
    loadingFallback={
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-primary-900 mb-4">
          月別推移
        </h2>
        <div className="rounded-lg border border-dashed border-secondary-200 bg-primary-50 p-4 text-center text-primary-500">
          ブラウザ環境でチャートを読み込み中です…
        </div>
      </section>
    }
  />
);

export default MonthlyArticleChart;
