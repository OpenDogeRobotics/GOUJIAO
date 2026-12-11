import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appShortName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    themeSwitch: {
      mode: 'light-dark',
    },
    nav: {
      title: (
        <span className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center bg-fd-primary text-[13px] font-semibold leading-none text-fd-primary-foreground">
            狗
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[13px] font-semibold tracking-[0.04em] text-fd-foreground">
              {appShortName}
            </span>
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-fd-muted-foreground">
              OpenDoge
            </span>
          </span>
        </span>
      ),
      url: '/',
    },
    links: [
      {
        text: '快速入门',
        url: '/docs/01-quick-start',
      },
      {
        text: '学习路线',
        url: '/docs/01-quick-start/learning-path',
      },
      {
        text: '项目选型',
        url: '/docs/01-quick-start/project-selection',
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
