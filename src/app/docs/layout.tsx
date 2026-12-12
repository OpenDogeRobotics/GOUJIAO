import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { AISearch, AISearchPanel, AISearchTrigger } from '@/components/ai/search';
import { MessageCircleIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout tree={source.getPageTree()} {...baseOptions()}>
      {process.env.NEXT_PUBLIC_STATIC_SITE === 'true' ? null : <AISearch>
        <AISearchPanel />
        <AISearchTrigger
          position="float"
          className={cn(
            buttonVariants({
              variant: 'secondary',
              className:
                'rounded-none border border-fd-border bg-fd-background text-fd-foreground shadow-none hover:bg-fd-muted',
            }),
          )}
        >
          <MessageCircleIcon className="size-4.5" />
          AI 问答
        </AISearchTrigger>
      </AISearch>}

      {children}
    </DocsLayout>
  );
}
