'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Mail, Copy, Check, MessageCircle } from 'lucide-react';

const email = 'hi@baiyongqiang.com';

export default function AboutPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 复制失败时静默处理
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-6 pt-28 pb-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-4 font-serif text-4xl font-bold text-foreground">
            关于
          </h1>
          <p className="mb-14 leading-relaxed text-muted-foreground">
            我是深海，公众号「深海湖说」的主理人。这里写投资成长类的内容——
            不只是理财，也包括健康、关系、认知这些能产生复利的事。这个网站是我整理思考、
            沉淀知识的地方，也是一份可以公开查阅的个人知识系统。
          </p>

          <div className="space-y-10">
            <section>
              <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/50">
                我相信
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { t: 'AI', d: '改变生产力' },
                  { t: '投资', d: '决定财富积累' },
                  { t: '学习', d: '决定人生上限' },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="rounded-2xl border border-border/60 bg-card/40 p-5"
                  >
                    <p className="font-serif text-xl font-bold text-primary">
                      {x.t}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground/70">
                      {x.d}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/50">
                长期研究
              </h2>
              <div className="flex flex-wrap gap-3">
                {['AI', '商业', '投资', '认知成长'].map((topic) => (
                  <span
                    key={topic}
                    className="inline-flex items-center rounded-full border border-border/50 bg-card/30 px-3 py-1.5 text-sm text-muted-foreground"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/50">
                联系方式
              </h2>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground/70">
                欢迎在公众号「深海湖说」留言，或通过邮件交流想法与合作。
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="inline-flex items-center gap-3 rounded-xl border border-border/50 bg-card/30 px-4 py-2.5 text-sm text-foreground">
                  <MessageCircle size={16} className="text-muted-foreground" />
                  <span>公众号：深海湖说</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="group inline-flex items-center gap-3 rounded-xl border border-border/50 bg-card/30 px-4 py-2.5 text-sm text-foreground transition hover:border-border hover:bg-card/50"
                >
                  <Mail size={16} className="text-muted-foreground" />
                  <span>{email}</span>
                  {copied ? (
                    <Check size={14} className="text-green-400" />
                  ) : (
                    <Copy
                      size={14}
                      className="text-muted-foreground/50 transition group-hover:text-muted-foreground"
                    />
                  )}
                </button>
              </div>
              {copied && (
                <p className="mt-2 text-xs text-green-400/80">邮箱已复制到剪贴板</p>
              )}
            </section>
          </div>

          <div className="mt-16 border-t border-border/30 pt-8">
            <p className="font-serif text-sm italic text-foreground/40">
              “想得深一点，走得远一点。”
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/articles"
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              浏览全部文章 →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
