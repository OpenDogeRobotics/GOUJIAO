'use client';

import Link from 'next/link';
import { Globe, Mail, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo / 品牌 */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">狗</span>
            </div>
            <span className="text-slate-300 font-semibold">精品大狗不可能不教</span>
          </div>

          {/* 导航链接 */}
          <nav className="flex items-center gap-6">
            <Link
              href="/docs"
              className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
            >
              文档
            </Link>
            <Link
              href="/docs"
              className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
            >
              教程
            </Link>
            <Link
              href="/docs"
              className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
            >
              关于
            </Link>
          </nav>

          {/* 社交链接 */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/dagou-teach"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 版权信息 */}
        <div className="mt-8 pt-8 border-t border-slate-800/30 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} 精品大狗不可能不教. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  );
}
