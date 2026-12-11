const stats = [
  { label: '系统教程', value: '30', unit: '篇' },
  { label: '知识模块', value: '05', unit: '个' },
  { label: '开源子仓库', value: '06', unit: '个' },
  { label: '技术栈', value: '05', unit: '层' },
];

export default function Stats() {
  return (
    <section aria-label="课程覆盖范围" className="border-b border-home-line bg-home-surface">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 lg:grid-cols-[minmax(0,1.15fr)_repeat(4,minmax(0,1fr))] lg:gap-x-0">
          <div className="col-span-2 flex items-center gap-3 py-6 lg:col-span-1 lg:py-8 lg:pr-8">
            <span className="size-1.5 bg-home-accent" aria-hidden="true" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-soft">
                Coverage
              </p>
              <p className="mt-1 text-[12px] tracking-[0.02em] text-home-muted">课程覆盖范围</p>
            </div>
          </div>

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-center border-t border-home-line py-6 lg:border-l lg:border-t-0 lg:border-home-line lg:px-8 lg:py-8"
            >
              <p className="text-[12px] tracking-[0.02em] text-home-soft">{stat.label}</p>
              <p className="mt-2 flex items-baseline gap-2 font-mono text-3xl font-normal tabular-nums text-home-fg sm:text-[2rem]">
                {stat.value}
                <span className="text-[10px] uppercase tracking-[0.08em] text-home-muted">
                  {stat.unit}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
