import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        {/* 左側: テキストコンテンツ */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl">
              庄司組
              <br />
              <span className="text-red-500">オフィシャルサイト</span>
            </h1>
            <p className="text-xl text-gray-700 md:text-2xl font-medium">
              笑いも、舞台裏も、<br className="md:hidden" />
              ぜんぶまとめて<span className="text-red-500 font-bold">&ldquo;庄司組&rdquo;</span>。
            </p>
            <p className="text-base text-gray-600 md:text-lg">
              一人お笑い芸人・庄司英志と、それを支える5人の活動をお届けします。
            </p>
          </div>

          {/* CTA ボタン */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link 
              href="/profile"
              className="rounded-full bg-red-500 px-8 py-4 text-center font-medium text-white 
                       transition-all hover:bg-red-600 hover:shadow-lg 
                       focus:outline-none focus:ring-4 focus:ring-red-200"
            >
              庄司英志とは
            </Link>
            <Link 
              href="/live"
              className="rounded-full border-2 border-red-500 bg-white px-8 py-4 text-center 
                       font-medium text-red-500 transition-all hover:bg-red-50 hover:shadow-lg
                       focus:outline-none focus:ring-4 focus:ring-red-200"
            >
              ライブ情報を見る
            </Link>
          </div>
        </div>

        {/* 右側: ダミービジュアル */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            {/* メインの円形プレースホルダー */}
            <div className="h-80 w-80 rounded-full bg-gradient-to-br from-red-400 via-red-500 to-red-600 
                          shadow-2xl flex items-center justify-center">
              <div className="text-center text-white space-y-2">
                <div className="text-6xl">🎭</div>
                <p className="text-lg font-medium">庄司組</p>
              </div>
            </div>
            
            {/* 装飾的な小さい円 */}
            <div className="absolute -top-4 -right-4 h-20 w-20 rounded-full bg-yellow-400 
                          shadow-lg flex items-center justify-center">
              <span className="text-2xl">⭐</span>
            </div>
            <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-blue-400 
                          shadow-lg flex items-center justify-center">
              <span className="text-xl">🎪</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}