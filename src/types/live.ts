export type LiveEvent = {
  id: string;
  title: string;
  date: string;       // ISO形式文字列 (例: "2025-12-24")
  time?: string;      // 開演時間 (例: "19:00 開演")
  place: string;      // 会場名
  price?: string;     // 料金情報 (例: "前売り 3,000円 / 当日 3,500円")
  url?: string;       // チケット販売サイトなどへのリンク
  status?: 'scheduled' | 'soldout' | 'finished';  // イベント状態
  note?: string;      // 追加情報 (例: "配信あり", "ゲスト出演")
};