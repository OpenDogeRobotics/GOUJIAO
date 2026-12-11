'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const command = 'git clone https://github.com/OpenDogeRobotics/GOUJIAO.git';

const steps = [
  {
    index: '01',
    title: '准备环境',
    text: '安装 Linux、Git、Node.js 与 pnpm，确认 Python 3.10+ 可与仿真器配合。',
  },
  {
    index: '02',
    title: '拉取仓库',
    text: '克隆教程仓库，按快速入门文档进入 docs，启动本地预览。',
  },
  {
    index: '03',
    title: '跑通首次仿真',
    text: '跟随 01 模块加载示例模型，在 MuJoCo 中让机械狗完成第一次站立。',
  },
];

export default function GettingStarted() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="start" className="scroll-mt-20 border-b border-home-line bg-home-surface">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="reveal min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-home-accent">
              02 / Get Started
            </p>
            <h2 className="mt-5 max-w-[16ch] text-3xl font-normal leading-[1.3] tracking-normal text-home-fg sm:text-4xl">
              三步，
              <br />
              把第一只狗跑起来
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.8] text-home-muted">
              不需要硬件。先克隆仓库，在本地阅读教程并跑通仿真，再决定是否连接实机。
            </p>

            <ol className="mt-9 border-t border-home-line">
              {steps.map((step, index) => (
                <li
                  key={step.index}
                  className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-home-line py-5"
                >
                  <span className="font-mono text-[11px] leading-6 tracking-[0.08em] text-home-accent">
                    {step.index}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-home-fg">{step.title}</p>
                    <p className="mt-1 text-[13px] leading-6 text-home-muted">{step.text}</p>
                  </div>
                  {index < steps.length - 1 && <span className="sr-only">下一步</span>}
                </li>
              ))}
            </ol>

            <a
              href="/docs/01-quick-start"
              className="group mt-7 inline-flex items-center gap-2 text-sm text-home-fg transition-colors hover:text-home-accent"
            >
              打开快速入门
              <ArrowUpRight className="size-4 text-home-muted transition-colors group-hover:text-home-accent" />
            </a>
          </div>

          <div className="reveal min-w-0 self-start">
            <div className="overflow-hidden border border-home-code-line bg-home-code">
              <div className="flex items-center gap-2 border-b border-home-code-line bg-home-code-bar px-4 py-2.5">
                <span className="size-2 rounded-full bg-home-code-fg/15" aria-hidden="true" />
                <span className="size-2 rounded-full bg-home-code-fg/15" aria-hidden="true" />
                <span className="size-2 rounded-full bg-home-code-fg/15" aria-hidden="true" />
                <span className="ml-2 font-mono text-[11px] tracking-[0.04em] text-home-code-fg/55">
                  bash — quickstart
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? '已复制命令' : '复制命令'}
                  className="ml-auto inline-flex items-center gap-1.5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-home-code-fg/45 transition-colors hover:bg-home-code-bar hover:text-home-code-fg/80"
                >
                  {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                  {copied ? 'copied' : 'copy'}
                </button>
              </div>

              <div className="p-4 sm:p-6">
                <pre className="overflow-x-auto">
                  <code className="font-mono text-[13px] leading-7 tracking-[0.02em] text-home-code-fg">
                    <span className="select-none text-home-code-fg/40">$ </span>
                    {command}
                  </code>
                </pre>
                <p className="mt-5 font-mono text-[11px] leading-6 tracking-[0.02em] text-home-code-fg/40">
                  # 期望输出
                  <br />
                  <span className="text-home-code-fg/75">
                    <span className="text-home-code-fg/40">Cloning into</span> 'GOUJIAO'...
                  </span>
                  <br />
                  <span className="text-home-code-fg/75">
                    <span className="text-home-code-fg/40">Remote:</span> Enumerating objects: 128,
                    done.
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-home-code-line px-4 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-code-fg/35">
                  tip — 使用 pnpm 安装依赖
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-code-fg/35">
                  {copied ? 'ready' : '1 command'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
