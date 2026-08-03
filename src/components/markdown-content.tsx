'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function MarkdownContent({ content }: { content: string }) {
  // 去掉单独成行的 Image 占位符（公众号抓取遗留，原图未迁移）
  const cleaned = content
    .split('\n')
    .filter((line) => line.trim() !== 'Image')
    .join('\n');

  return (
    <div className="article-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-12 mb-4 font-serif text-2xl font-bold text-foreground">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-8 mb-3 text-xl font-semibold text-foreground">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-5 text-[15px] leading-8 text-foreground/80">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 rounded-r-lg border-l-2 border-primary/60 bg-primary/5 py-2 pl-5 text-foreground/70 italic">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="mb-5 ml-5 list-disc space-y-2 text-foreground/80">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 ml-5 list-decimal space-y-2 text-foreground/80">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="pl-1 leading-8">{children}</li>
          ),
          hr: () => <hr className="my-10 border-border/60" />,
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          code: ({ className, children }) => (
            <code
              className={`rounded bg-muted px-1.5 py-0.5 text-[0.85em] text-foreground/90 ${
                className || ''
              }`}
            >
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="my-6 overflow-x-auto rounded-xl border border-border/60 bg-card/60 p-4 text-sm">
              {children}
            </pre>
          ),
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt || ''}
              className="my-8 w-full rounded-xl border border-border/60"
            />
          ),
        }}
      >
        {cleaned}
      </ReactMarkdown>
    </div>
  );
}
