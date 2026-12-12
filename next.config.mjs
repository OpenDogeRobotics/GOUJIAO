import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  ...(isGitHubPages
    ? {
        output: 'export',
        basePath: '/GOUJIAO',
        distDir: '.next-pages',
        trailingSlash: true,
        images: { unoptimized: true },
        typescript: { tsconfigPath: 'tsconfig.pages.json' },
      }
    : {}),
};

export default withMDX(config);
