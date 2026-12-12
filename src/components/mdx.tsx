import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Math } from '@/components/math';

export function getMDXComponents(components?: MDXComponents) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return {
    ...defaultMdxComponents,
    Math,
    img: ({ src, ...props }) => (
      <img
        {...props}
        src={typeof src === 'string' && src.startsWith('/') ? `${basePath}${src}` : src}
      />
    ),
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
