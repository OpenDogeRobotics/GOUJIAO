'use client';

import Link from 'next/link';
import { ChevronRight, Zap, Cpu, Brain, Rocket } from 'lucide-react';

const features = [
  {
    icon: Cpu,
    title: '硬件组装',
    description: '从零开始搭建你的四足机械狗，掌握机械结构与电路连接的核心技能',
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
    iconColor: 'text-blue-400',
  },
  {
    icon: Zap,
    title: '运动控制',
    description: '深入理解步态算法与动力学模型，让你的机械狗灵活行走、奔跑、跳跃',
    color: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-emerald-500/30',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Brain,
    title: 'AI 算法',
    description: '学习强化学习、计算机视觉等前沿技术，赋予机械狗智能感知与决策能力',
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-500/30',
    iconColor: 'text-purple-400',
  },
  {
    icon: Rocket,
    title: '实战项目',
    description: '通过真实项目案例，将理论知识转化为可运行的具身智能应用',
    color: 'from-orange-500/20 to-red-500/20',
    borderColor: 'border-orange-500/30',
    iconColor: 'text-orange-400',
  },
];

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        {/* 主标题区域 */}
        <div className="text-center mb-16 animate-fade-in">
          {/* 标签 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-slate-300">具身智能教程系列</span>
          </div>

          {/* 大标题 */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 tracking-tight animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <span className="gradient-text">精品大狗不可能不教</span>
          </h1>

          {/* 副标题 */}
          <p className="text-lg sm:text-xl lg:text-2xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            具身智能四足机械狗从入门到精通
          </p>

          {/* 描述 */}
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto mb-12 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            系统化的教程体系，涵盖硬件搭建、运动控制、AI 算法到实战部署，
            助你打造属于自己的具身智能四足机器人。
          </p>

          {/* CTA 按钮 */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 active:scale-95"
            >
              开始学习
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* 特色卡片 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-6 rounded-2xl bg-slate-900/50 border ${feature.borderColor} backdrop-blur-sm glow-card cursor-default animate-fade-in-up`}
              style={{ animationDelay: `${0.8 + index * 0.1}s` }}
            >
              {/* 渐变背景 */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative">
                {/* 图标 */}
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>

                {/* 标题 */}
                <h3 className="text-lg font-bold text-slate-100 mb-2">
                  {feature.title}
                </h3>

                {/* 描述 */}
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 底部装饰线 */}
        <div className="mt-20 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent animate-scale-x" style={{ animationDelay: '1.3s' }} />
      </div>
    </div>
  );
}
