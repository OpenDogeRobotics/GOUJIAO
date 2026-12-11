import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type Module = {
  href: string;
  index: string;
  title: string;
  tagline: string;
  count: string;
  topics: string[];
};

const modules: Module[] = [
  {
    href: '/docs/01-quick-start',
    index: '01',
    title: '快速入门',
    tagline: '认识项目、选定路线、装好环境，在仿真里跑出第一步。',
    count: '9 篇',
    topics: ['行业全景', '学习路线', '工具栈', '首次运行'],
  },
  {
    href: '/docs/02-hardware',
    index: '02',
    title: '硬件篇',
    tagline: '从整机拓扑、机械结构到电机与传感器，理解机器人的物理约束。',
    count: '5 篇',
    topics: ['硬件架构', '机械设计', 'EL05 电机', '传感器'],
  },
  {
    href: '/docs/03-software',
    index: '03',
    title: '软件篇',
    tagline: '看懂非 ROS C++ 运行时、CAN 通信、48 维契约与安全状态机。',
    count: '5 篇',
    topics: ['软件架构', 'SocketCAN', 'ROS 1 可视化', '源码精读'],
  },
  {
    href: '/docs/04-control',
    index: '04',
    title: '控制算法',
    tagline: '运动学、步态规划、平衡控制，一直到 MPC 与全身控制。',
    count: '5 篇',
    topics: ['正逆运动学', '步态规划', '状态估计', 'MPC / WBC'],
  },
  {
    href: '/docs/05-ai',
    index: '05',
    title: 'AI 与具身智能',
    tagline: '用强化学习与模仿学习训练策略，再通过 ONNX 部署到仿真和实机。',
    count: '5 篇',
    topics: ['PPO', '模仿学习', '视觉感知', 'Sim2Real'],
  },
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="scroll-mt-20 border-b border-home-line">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-12">
          <div className="reveal">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-home-accent">
              01 / Curriculum
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-home-muted">
              30 篇 · 05 模块
            </p>
          </div>

          <div className="reveal">
            <h2 className="max-w-[22ch] text-3xl font-normal leading-[1.3] tracking-normal text-home-fg text-balance sm:text-4xl">
              五个模块，覆盖四足机器人全栈
            </h2>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.8] text-home-muted">
              按依赖顺序组织：先建立认知并跑通仿真，再深入硬件与软件，最后进入控制算法和 AI
              训练。每个模块都给出可验证的产出。
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-home-line">
          {modules.map((module) => (
            <Link
              key={module.href}
              href={module.href}
              className="group relative grid grid-cols-[2rem_1fr_auto] items-start gap-x-4 border-b border-home-line py-6 transition-colors hover:bg-home-hover focus-visible:bg-home-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-home-accent sm:grid-cols-[2.75rem_1fr_auto] sm:gap-x-6 lg:grid-cols-[3.5rem_minmax(0,1.25fr)_minmax(0,1fr)_auto] lg:items-center lg:py-7"
            >
              <span
                className="absolute inset-y-0 left-0 w-0.5 bg-home-accent opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />

              <span className="font-mono text-[11px] leading-6 tracking-[0.08em] text-home-muted transition-colors group-hover:text-home-accent lg:text-xs">
                {module.index}
              </span>

              <div className="min-w-0">
                <h3 className="text-base font-semibold text-home-fg sm:text-lg">
                  {module.title}
                  <span className="ml-2 align-middle font-mono text-[10px] font-normal tracking-[0.08em] text-home-muted lg:hidden">
                    {module.count}
                  </span>
                </h3>
                <p className="mt-1.5 max-w-[54ch] text-[13px] leading-6 text-home-muted sm:text-sm sm:leading-7">
                  {module.tagline}
                </p>
              </div>

              <div className="hidden flex-wrap items-center gap-x-2 gap-y-1 lg:flex">
                {module.topics.map((topic, index) => (
                  <span key={topic} className="flex items-center gap-2">
                    {index > 0 && (
                      <span className="text-home-line-strong" aria-hidden="true">
                        /
                      </span>
                    )}
                    <span className="text-[11px] tracking-[0.02em] text-home-muted">{topic}</span>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-5 self-start pt-0.5 lg:self-center lg:pt-0">
                <span className="hidden font-mono text-[11px] tracking-[0.08em] text-home-soft lg:block">
                  {module.count}
                </span>
                <ArrowUpRight className="size-4 text-home-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-home-accent" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link
            href="/docs"
            className="group inline-flex items-center gap-2 text-[13px] text-home-soft transition-colors hover:text-home-fg"
          >
            浏览全部 30 篇
            <ArrowUpRight className="size-4 text-home-muted transition-colors group-hover:text-home-accent" />
          </Link>
        </div>
      </div>
    </section>
  );
}
