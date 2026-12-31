import React from "react";
import ClientOnlyLoader from "@/components/ClientOnlyLoader";
import type { SplatoonSeasonRecord } from "@/domains/hobbies/splatoon";

type Props = {
  records: readonly SplatoonSeasonRecord[];
};

const loadSplatoonXpChart = () =>
  import("@/components/hobbies/SplatoonXpChart.client");

const SplatoonXpChart: React.FC<Props> = (props) => (
  <ClientOnlyLoader
    loader={loadSplatoonXpChart}
    componentProps={props}
    errorFallbackTitle="シーズン推移チャートの読み込みに失敗しました"
    loadingFallback={
      <section className="mb-10">
        <h2 className="mb-4 text-2xl font-semibold text-primary-900">
          シーズン推移
        </h2>
        <div className="rounded-lg border border-dashed border-secondary-200 bg-primary-50 p-4 text-center text-primary-500">
          ブラウザ環境でチャートを読み込み中です…
        </div>
      </section>
    }
  />
);

export default SplatoonXpChart;
