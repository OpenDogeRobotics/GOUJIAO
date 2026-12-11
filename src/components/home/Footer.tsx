import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { gitConfig } from '@/lib/shared';

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const groups: { title: string; links: FooterLink[] }[] = [
  {
    title: '教程',
    links: [
      { label: '文档总览', href: '/docs' },
      { label: '快速入门', href: '/docs/01-quick-start' },
      { label: '硬件篇', href: '/docs/02-hardware' },
      { label: '控制算法', href: '/docs/04-control' },
    ],
  },
  {
    title: '仓库',
    links: [
      { label: 'GOUJIAO', href: `https://github.com/${gitConfig.user}/${gitConfig.repo}`, external: true },
      { label: 'OpenDoge', href: `https://github.com/${gitConfig.user}`, external: true },
      { label: '问题反馈', href: `https://github.com/${gitConfig.user}/${gitConfig.repo}/issues`, external: true },
      { label: '版本发布', href: `https://github.com/${gitConfig.user}/${gitConfig.repo}/releases`, external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer aria-label="页脚">
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-14 pt-16 sm:px-8 sm:pb-16">
        <div className="grid gap-12 border-t border-home-line pt-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center bg-home-action text-[13px] font-semibold leading-none text-home-action-fg">
                狗
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[13px] font-semibold tracking-[0.04em] text-home-fg">
                  狗叫教程
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-home-muted">
                  OpenDoge Docs
                </span>
              </span>
            </div>

            <p className="mt-5 max-w-[42ch] text-[13px] leading-7 text-home-muted">
              以精品大狗项目为核心，系统整理四足机器人从硬件、软件、控制算法到 AI
              与具身智能的中文教程。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-home-muted">
                  {group.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] text-home-soft transition-colors hover:text-home-fg"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[13px] text-home-soft transition-colors hover:text-home-fg"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-home-line pt-7">
          <p className="text-[11px] tracking-[0.04em] text-home-muted">
            © 2026 {gitConfig.user} · 精品大狗不可能不教
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] tracking-[0.04em] text-home-muted transition-colors hover:text-home-soft"
            >
              GitHub
            </a>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 border-b border-home-line-strong pb-0.5 text-[11px] tracking-[0.04em] text-home-soft transition-colors hover:border-home-accent hover:text-home-fg"
            >
              回到顶部
              <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
