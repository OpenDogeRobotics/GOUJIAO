import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';
import { createTokenizer } from '@orama/tokenizers/mandarin';

const mandarinTokenizer = createTokenizer();
const baseTokenize = mandarinTokenizer.tokenize.bind(mandarinTokenizer);

// Mandarin tokenizer 会把「运动学」切成「运动 / 学」，单字「学」会命中大量无关页面。
// 额外补充 2–3 字的连续中文 n-gram，让完整词在检索时获得更高权重。
mandarinTokenizer.tokenize = (raw, language, prop, withCache) => {
  const tokens = baseTokenize(raw, language, prop, withCache);

  for (const run of raw.match(/[\u3400-\u9fff]{2,}/g) ?? []) {
    for (let size = 2; size <= 3; size++) {
      for (let start = 0; start + size <= run.length; start++) {
        tokens.push(run.slice(start, start + size));
      }
    }
  }

  return [...new Set(tokens)];
};

export const { GET } = createFromSource(source, {
  // 中文内容需要用 mandarin tokenizer 分词，默认的英文分词对中文几乎不可用
  tokenizer: mandarinTokenizer,
  search: {
    groupBy: {
      properties: ['page_id'],
      maxResult: 3,
    },
  },
});
