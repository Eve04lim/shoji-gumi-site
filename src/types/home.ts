export type TopicCategory = 'live' | 'video' | 'news';

export type Topic = {
  id: string;
  title: string;
  description: string;
  date: string;      // ISO形式の文字列 (例: "2025-11-01")
  category: TopicCategory;
  href?: string;     // 詳細ページや外部リンク（あれば）
};