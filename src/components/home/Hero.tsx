import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const specs = [
  { label: '整机自由度', value: '12', unit: 'DOF' },
  { label: '系统教程', value: '30', unit: '篇' },
  { label: '知识模块', value: '05', unit: '个' },
  { label: '开源子仓库', value: '06', unit: '个' },
  { label: '技术栈', value: '05', unit: '层' },
];

const capabilities = [
  { index: '01', title: '硬件结构', note: '机械 · 电机 · 传感器' },
  { index: '02', title: '运动控制', note: '运动学 · 步态 · MPC' },
  { index: '03', title: 'AI 与具身智能', note: '强化学习 · 模仿学习 · 感知' },
  { index: '04', title: '仿真到实机', note: 'MuJoCo · Sim2Real' },
];

export default function Hero() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  return (
    <section className="relative overflow-hidden border-b border-home-line">
      <div className="home-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="home-glow pointer-events-none absolute -top-40 right-0 h-[460px] w-[460px] rounded-full blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1240px] gap-14 px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16 lg:pb-20 lg:pt-28">
        <div>
          <div className="flex items-center gap-3">
            <span className="size-1.5 bg-home-accent" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-home-muted">
              OpenDoge · 四足机器人中文教程
            </p>
          </div>

          <h1 className="mt-7 text-[clamp(3rem,6.8vw,5.5rem)] font-light leading-[1.3] tracking-normal text-home-fg text-balance">
            精品大狗
            <br />
            <span className="text-home-muted">不可能不教</span>
            <span className="text-home-accent">。</span>
          </h1>

          <p className="mt-7 max-w-[32ch] text-lg leading-[1.75] text-home-soft sm:text-xl">
            具身智能四足机械狗，从入门到跑通实机。
          </p>
          <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.8] text-home-muted">
            30 篇系统教程，覆盖快速入门、硬件、软件、控制算法与 AI 五个模块。每一步都有可执行的命令和能验证的产出。
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/docs"
              className="group inline-flex h-12 items-center gap-3 bg-home-action px-6 text-sm tracking-[0.01em] text-home-action-fg transition-colors hover:bg-home-action-hover active:bg-home-action-active"
            >
              开始学习
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/docs/01-quick-start/learning-path"
              className="group inline-flex items-center gap-2 border-b border-home-line-strong pb-1 text-sm text-home-fg transition-colors hover:border-home-accent hover:text-home-accent"
            >
              查看学习路线
              <ArrowUpRight className="size-4 text-home-muted transition-colors group-hover:text-home-accent" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.08em] text-home-muted">
            <span>无需硬件</span>
            <span className="text-home-line-strong">/</span>
            <span>仿真优先</span>
            <span className="text-home-line-strong">/</span>
            <span>中文全栈</span>
          </div>
        </div>

        <div className="relative lg:mt-2">
          <figure className="group relative z-10 mx-auto w-[84%] max-w-[420px] -rotate-2 bg-white p-3 pb-10 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.55)] ring-1 ring-black/10 transition-transform duration-500 hover:rotate-0 sm:max-w-[460px]">
            <span
              className="absolute -top-4 left-1/2 z-10 size-7 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#a6c8ff_0%,#0f62fe_45%,#002d9c_100%)] shadow-[0_8px_16px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.55)] ring-1 ring-black/20"
              aria-hidden="true"
            />
            <Image
              src={`${basePath}/images/opendoge-simulator.png`}
              alt="OpenDoge 浏览器仿真器，黑白点阵风格的四足机器人"
              width={1448}
              height={1086}
              priority
              sizes="(min-width: 1024px) 460px, 84vw"
              className="h-auto w-full"
            />
            <figcaption className="absolute inset-x-3 bottom-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
              OpenDoge / Simulator
            </figcaption>
          </figure>

          <div className="relative mt-10 border border-home-line bg-home-panel">
            <span className="absolute -left-px -top-px size-2 border-l border-t border-home-accent/70" aria-hidden="true" />
            <span className="absolute -right-px -top-px size-2 border-r border-t border-home-accent/70" aria-hidden="true" />
            <span className="absolute -bottom-px -left-px size-2 border-b border-l border-home-accent/70" aria-hidden="true" />
            <span className="absolute -bottom-px -right-px size-2 border-b border-r border-home-accent/70" aria-hidden="true" />

            <div className="flex items-center justify-between border-b border-home-line bg-home-panel-head px-5 py-3.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-soft">
                System Spec
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-muted">
                v1.0 / 2026
              </span>
            </div>

            <div className="px-5 py-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 border-b border-home-line/70 py-3 last:border-b-0"
                >
                  <span className="text-[13px] text-home-soft">{spec.label}</span>
                  <span className="flex items-baseline gap-1.5 font-mono text-sm tabular-nums text-home-fg">
                    {spec.value}
                    <span className="text-[10px] uppercase tracking-[0.08em] text-home-muted">
                      {spec.unit}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-home-line px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-muted">
                技术链路
              </p>
              <p className="mt-2 font-mono text-[11px] leading-6 tracking-[0.02em] text-home-soft">
                MuJoCo · mjlab · RSL-RL · ONNX
              </p>
            </div>

            <div className="flex items-center gap-2 border-t border-home-line bg-home-panel-head px-5 py-3">
              <span className="size-1.5 bg-home-success" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-soft">
                Sim2Real ready
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-home-line">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-2 gap-x-8 gap-y-7 px-5 py-7 sm:px-8 lg:grid-cols-4 lg:gap-0 lg:py-8">
          {capabilities.map((item) => (
            <div
              key={item.index}
              className="lg:border-l lg:border-home-line lg:pl-7 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-mono text-[10px] tracking-[0.08em] text-home-muted">{item.index}</p>
              <p className="mt-2 text-sm font-medium text-home-fg">{item.title}</p>
              <p className="mt-1 text-xs leading-5 text-home-muted">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
