'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';

const navLinks = [
  { label: '首页', href: '/' },
  { label: '文档', href: '/docs' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-blue-500/25 transition-all">
              <span className="text-white font-bold text-sm">狗</span>
            </div>
            <span className="text-slate-200 font-semibold hidden sm:block">精品大狗不可能不教</span>
          </Link>

          {/* 桌面导航 */}
          <div className="hidden sm:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-all"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/docs"
              className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 text-sm text-slate-200 hover:bg-slate-700/50 hover:border-slate-600/50 transition-all"
            >
              <BookOpen className="w-4 h-4" />
              开始学习
            </Link>
          </div>

          {/* 移动端菜单按钮 */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="sm:hidden w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 移动端菜单 */}
      {isOpen && (
        <div className="sm:hidden border-t border-slate-800/50 bg-slate-950/95 backdrop-blur-md">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-all"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/docs"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-800/50 text-sm text-slate-200 hover:bg-slate-700/50 transition-all mt-2"
            >
              <BookOpen className="w-4 h-4" />
              开始学习
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
