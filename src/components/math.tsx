import katex from 'katex';

export function Math({ tex, display }: { tex?: string; display?: string }) {
  if (!tex) return null;

  const isDisplay = display === 'true';
  const html = katex.renderToString(tex, {
    displayMode: isDisplay,
    throwOnError: false,
  });

  if (isDisplay) {
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
