import { RootProvider } from 'fumadocs-ui/provider/next';
import 'katex/dist/katex.min.css';
import '@fontsource/ibm-plex-sans/latin-300.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './global.css';
import type { Metadata } from 'next';
import { appName, appShortName } from '@/lib/shared';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: `${appName}（${appShortName}） | OpenDoge 四足机器人中文教程`,
    template: `%s | ${appShortName}`,
  },
  description:
    '《狗叫教程》是一套面向具身智能四足机器人的完整中文教程：从行业全景、硬件结构、软件架构，到运动控制、强化学习与实机部署，基于 OpenDoge 全栈开源项目。',
  keywords: [
    '四足机器人',
    '具身智能',
    'OpenDoge',
    '强化学习',
    '运动控制',
    'MuJoCo',
    'mjlab',
    'RSL-RL',
    '机器人教程',
  ],
  authors: [{ name: 'OpenDogeRobotics' }],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: `${appName}（${appShortName}）`,
    title: `${appName}（${appShortName}） | OpenDoge 四足机器人中文教程`,
    description:
      '《狗叫教程》从硬件到 AI 的完整四足机器人中文教程，带你跑通 OpenDoge 的仿真、训练与部署。',
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider
          theme={{
            defaultTheme: 'dark',
            enableSystem: true,
            disableTransitionOnChange: true,
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
