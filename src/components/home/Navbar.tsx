'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import GithubIcon from '@/components/github-icon';
import { gitConfig } from '@/lib/shared';
import { cn } from '@/lib/cn';

const navLinks = [
  { label: '首页', href: '/' },
  { label: '文档', href: '/docs' },
  { label: '课程', href: '/#curriculum' },
  { label: '上手', href: '/#start' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-home-line bg-home-nav backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="狗叫教程首页">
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
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <nav className="flex items-center" aria-label="首页导航">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex h-10 items-center px-3 text-sm transition-colors',
                    active
                      ? 'text-home-accent shadow-[inset_0_-2px_0_0_var(--gj-accent)]'
                      : 'text-home-soft hover:bg-home-hover hover:text-home-fg',
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <span className="mx-3 h-4 w-px bg-home-line" />

          <ThemeSwitch className="ml-1" />

          <a
            href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub 仓库"
            className="ml-1 flex size-10 items-center justify-center text-home-soft transition-colors hover:bg-home-hover hover:text-home-fg"
          >
            <GithubIcon className="size-4" />
          </a>

          <Link
            href="/docs"
            className="ml-2 inline-flex h-10 items-center gap-2 bg-home-action px-4 text-sm font-medium text-home-action-fg transition-colors hover:bg-home-action-hover active:bg-home-action-active"
          >
            开始学习
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? '关闭菜单' : '打开菜单'}
          aria-expanded={isOpen}
          aria-controls="home-mobile-nav"
          className="flex size-10 items-center justify-center border border-home-line text-home-soft transition-colors hover:border-home-line-strong hover:text-home-fg md:hidden"
        >
          {isOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {isOpen && (
        <div id="home-mobile-nav" className="border-t border-home-line bg-home-bg md:hidden">
          <nav className="mx-auto w-full max-w-[1240px] px-5 py-2 sm:px-8" aria-label="移动端导航">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'flex items-center justify-between border-b border-home-line py-3.5 text-sm',
                  isActive(link.href) ? 'text-home-accent' : 'text-home-soft',
                )}
              >
                <span>{link.label}</span>
                <span className="font-mono text-[10px] tracking-[0.08em] text-home-muted">
                  0{index + 1}
                </span>
              </Link>
            ))}

            <div className="flex items-center justify-between gap-4 py-4">
              <div className="flex items-center gap-2">
                <ThemeSwitch />
                <a
                  href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 text-sm text-home-soft"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                </a>
              </div>
              <Link
                href="/docs"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-10 items-center gap-2 bg-home-action px-4 text-sm font-medium text-home-action-fg"
              >
                开始学习
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
