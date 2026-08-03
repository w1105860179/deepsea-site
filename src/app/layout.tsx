import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '深海 | AI · 投资 · 成长',
    template: '%s | 深海',
  },
  description:
    '深海的个人知识系统 —— 把 AI、投资与成长讲明白，帮普通人建立可复用的认知框架。',
  keywords: ['深海', 'AI', '投资', '成长', '认知', '个人知识系统'],
  authors: [{ name: '深海' }],
  openGraph: {
    title: '深海 | AI · 投资 · 成长',
    description:
      '深海的个人知识系统 —— 把 AI、投资与成长讲明白，帮普通人建立可复用的认知框架。',
    locale: 'zh_CN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN" className="dark">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
