import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">深海</p>
          <p className="mt-1 text-xs text-muted-foreground">
            AI · 投资 · 成长 —— 个人知识系统
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/articles"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            文章
          </Link>
          <Link
            href="/tools"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            工具
          </Link>
          <Link
            href="/about"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            关于
          </Link>
        </div>

        <p className="text-xs text-muted-foreground/50">© 2026 深海</p>
      </div>
    </footer>
  );
}
