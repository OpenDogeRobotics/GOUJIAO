import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import Curriculum from '@/components/home/Curriculum';
import GettingStarted from '@/components/home/GettingStarted';
import Footer from '@/components/home/Footer';
import Navbar from '@/components/home/Navbar';

export const metadata: Metadata = {
  title: {
    absolute: '精品大狗不可能不教（狗叫教程） | OpenDoge 四足机器人中文教程',
  },
  description:
    '《狗叫教程》30 篇系统教程，覆盖快速入门、硬件、软件、控制算法与 AI。基于 OpenDoge 全栈开源项目，带你从仿真一路跑到实机。',
};

export default function HomePage() {
  return (
    <div id="top" className="home-page min-h-screen bg-home-bg text-home-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-home-action focus:px-4 focus:py-2 focus:text-sm focus:text-home-action-fg"
      >
        跳到正文
      </a>
      <Navbar />
      <main id="main" className="pt-16">
        <Hero />
        <Stats />
        <Curriculum />
        <GettingStarted />
      </main>
      <Footer />
    </div>
  );
}
