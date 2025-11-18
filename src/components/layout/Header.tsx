'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'ホーム' },
  { href: '/profile', label: '庄司英志とは' },
  { href: '/live', label: 'ライブ・出演情報' },
  { href: '/contents', label: 'コンテンツ' },
  { href: '/members', label: '庄司組メンバー' },
  { href: '/contact', label: 'お問い合わせ' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        {/* ロゴ部分 */}
        <Link href="/" className="flex items-baseline gap-2">
          <span className="rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white">
            OFFICIAL
          </span>
          <span className="text-lg font-bold tracking-tight">
            庄司組
          </span>
        </Link>

        {/* ナビ */}
        <nav className="hidden gap-4 text-sm font-medium md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  'rounded-full px-3 py-1 transition ' +
                  (active
                    ? 'bg-red-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100')
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
