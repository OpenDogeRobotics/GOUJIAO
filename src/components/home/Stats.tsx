'use client';

import { BookOpen, Users, Clock, Award } from 'lucide-react';

const stats = [
  { icon: BookOpen, label: '教程章节', value: '50+' },
  { icon: Users, label: '社区成员', value: '1,000+' },
  { icon: Clock, label: '学习时长', value: '200h+' },
  { icon: Award, label: '实战项目', value: '10+' },
];

export default function Stats() {
  return (
    <div className="relative py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="group relative p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 text-center hover:bg-slate-800/40 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${1.5 + index * 0.1}s` }}
            >
              <div className="flex justify-center mb-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800/80 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-5 h-5 text-slate-300" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
