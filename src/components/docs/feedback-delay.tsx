"use client";

import { useState } from "react";

// First four measurements in public/opendoge/transfer.csv.
const trials = [[0, 1.5983], [10, 1.5036], [20, 1.4031], [40, 1.3051]] as const;

export function FeedbackDelay() {
  const [index, select] = useState(3);
  const [delay, distance] = trials[index];
  const baseline = trials[0][1];
  return (
    <section className="not-prose my-6 rounded-xl border p-5 text-sm" aria-label="关节反馈延迟对比">
      <div className="flex flex-wrap items-center gap-2">
        <strong>关节反馈延迟</strong>
        {trials.map(([ms], i) => (
          <button type="button" key={ms} aria-pressed={index === i}
            className="cursor-pointer rounded-lg border px-3 py-1.5 aria-pressed:bg-fd-primary aria-pressed:text-fd-primary-foreground"
            onClick={() => select(i)}>{ms} ms</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 space-y-4 tabular-nums">
        {[baseline, distance].map((value, i) => (
          <div key={i}>
            <div className="mb-1 flex justify-between">
              <span>{i ? delay + " ms 反馈" : "无额外延迟"}</span>
              <strong>{value.toFixed(4)} m</strong>
            </div>
            <div className="h-3 rounded-full bg-fd-muted">
              <div className={i ? "h-full rounded-full bg-teal-500" : "h-full rounded-full bg-slate-400"}
                style={{ width: (value / baseline) * 100 + "%" }} />
            </div>
          </div>
        ))}
        <div>{delay ? "3 秒内少走 " + ((baseline - distance) * 100).toFixed(1) + " 厘米，前进距离减少 " + ((1 - distance / baseline) * 100).toFixed(1) + "%。" : "基准组平均前进速度为 0.533 米/秒。"}</div>
      </div>
    </section>
  );
}
