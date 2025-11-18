import type { Metadata } from 'next';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import './globals.css';


export const metadata: Metadata = {
  title: '庄司組 | 庄司英志オフィシャルサイト',
  description: '一人お笑い芸人・庄司英志と、それを支える5人による「庄司組」の公式サイト。',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="bg-slate-50 text-gray-900">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
