import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import remarkMath from 'remark-math';
import { visit } from 'unist-util-visit';

function remarkMathComponent() {
  return (tree: any) => {
    visit(tree, (node: any, index: any, parent: any) => {
      if (parent == null || index == null) return;

      if (node.type === 'math' || node.type === 'inlineMath') {
        const display = node.type === 'math';

        parent.children[index] = {
          type: display ? 'mdxJsxFlowElement' : 'mdxJsxTextElement',
          name: 'Math',
          attributes: [
            { type: 'mdxJsxAttribute', name: 'tex', value: node.value },
            ...(display
              ? [{ type: 'mdxJsxAttribute', name: 'display', value: 'true' }]
              : []),
          ],
          children: [],
        };

        return index;
      }
    });
  };
}

// You can customize Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkMath, remarkMathComponent],
  },
});
