import Link from 'next/link';
import { Topic, TopicCategory } from '../../types/home';
import { mockTopics } from '../../data/topics';

const categoryConfig: Record<TopicCategory, { label: string; bgColor: string; textColor: string; icon: string }> = {
  live: {
    label: 'ライブ',
    bgColor: 'bg-red-100',
    textColor: 'text-red-700',
    icon: '🎭'
  },
  video: {
    label: '動画',
    bgColor: 'bg-blue-100', 
    textColor: 'text-blue-700',
    icon: '📹'
  },
  news: {
    label: 'ニュース',
    bgColor: 'bg-green-100',
    textColor: 'text-green-700', 
    icon: '📰'
  }
};

function TopicCard({ topic }: { topic: Topic }) {
  const config = categoryConfig[topic.category];
  const formattedDate = new Date(topic.date).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'numeric', 
    day: 'numeric'
  });

  const cardContent = (
    <div className="group h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-md 
                   transition-all hover:shadow-xl hover:-translate-y-1">
      {/* カテゴリーバッジと日付 */}
      <div className="flex items-center justify-between mb-4">
        <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium
                        ${config.bgColor} ${config.textColor}`}>
          <span>{config.icon}</span>
          {config.label}
        </span>
        <time className="text-sm text-gray-500" dateTime={topic.date}>
          {formattedDate}
        </time>
      </div>

      {/* タイトル */}
      <h3 className="mb-3 text-lg font-bold text-gray-900 group-hover:text-red-600 
                   transition-colors line-clamp-2">
        {topic.title}
      </h3>

      {/* 説明文 */}
      <p className="text-sm text-gray-600 line-clamp-3">
        {topic.description}
      </p>

      {/* リンクがある場合の矢印アイコン */}
      {topic.href && (
        <div className="mt-4 flex justify-end">
          <span className="text-red-500 group-hover:text-red-600 transition-colors">
            →
          </span>
        </div>
      )}
    </div>
  );

  return topic.href ? (
    <Link href={topic.href} className="block h-full">
      {cardContent}
    </Link>
  ) : (
    <div className="h-full">
      {cardContent}
    </div>
  );
}

export function TopicsSection() {
  return (
    <section className="py-16">
      <div className="space-y-8">
        {/* セクションタイトル */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            庄司組からのお知らせ
          </h2>
          <p className="text-gray-600 md:text-lg">
            最新のライブ情報・動画・活動報告をお届けします
          </p>
        </div>

        {/* トピックスカード一覧 */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mockTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>

        {/* もっと見るボタン */}
        <div className="text-center">
          <Link
            href="/contents"
            className="inline-flex items-center gap-2 rounded-full border-2 border-red-500 
                     bg-white px-8 py-3 font-medium text-red-500 transition-all 
                     hover:bg-red-50 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-red-200"
          >
            すべてのコンテンツを見る
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}