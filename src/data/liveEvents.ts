import { LiveEvent } from '../types/live';

export const mockLiveEvents: LiveEvent[] = [
  {
    id: '1',
    title: '庄司英志単独ライブ「年末大感謝祭」',
    date: '2024-12-15',
    time: '19:00 開演 (18:30 開場)',
    place: '新宿ロフトプラスワン',
    price: '前売り 3,000円 / 当日 3,500円 (ドリンク代別)',
    url: 'https://example.com/tickets/1',
    status: 'scheduled',
    note: '年内最後の単独ライブ！特別ゲストあり'
  },
  {
    id: '2',
    title: '庄司組 新春ライブ',
    date: '2025-01-12',
    time: '18:00 開演 (17:30 開場)',
    place: '渋谷アップリンク',
    price: '前売り 2,500円 / 当日 3,000円',
    status: 'scheduled',
    note: 'メンバー総出演！新年最初のライブ'
  },
  {
    id: '3',
    title: '庄司英志 × ○○コラボライブ',
    date: '2025-02-08',
    time: '19:30 開演',
    place: '下北沢SHELTER',
    price: '前売り 3,500円 / 当日 4,000円',
    status: 'scheduled',
    note: '豪華ゲストとのコラボレーション企画'
  },
  {
    id: '4',
    title: '庄司組ファンミーティング',
    date: '2025-02-23',
    time: '15:00 開始',
    place: '新宿某所（詳細は後日発表）',
    price: '参加費 1,500円',
    status: 'scheduled',
    note: 'ファン限定！トークセッション＆質問コーナー'
  },
  {
    id: '5',
    title: '庄司英志 春のワンマンライブ',
    date: '2025-03-20',
    time: '19:00 開演',
    place: '恵比寿ザ・ガーデンホール',
    price: '前売り 4,500円 / 当日 5,000円',
    status: 'scheduled',
    note: '庄司組史上最大規模の会場で開催！'
  },
  {
    id: '6',
    title: '庄司英志単独ライブ「秋の夜長」',
    date: '2024-11-02',
    time: '19:00 開演',
    place: '渋谷アップリンク',
    price: '前売り 3,000円 / 当日 3,500円',
    status: 'finished',
    note: '満員御礼で終了しました'
  },
  {
    id: '7',
    title: '庄司組 ハロウィンスペシャル',
    date: '2024-10-31',
    time: '20:00 開演',
    place: '新宿ロフトプラスワン',
    price: '前売り 2,800円 / 当日 3,300円',
    status: 'finished',
    note: '仮装大歓迎だった特別公演'
  },
  {
    id: '8',
    title: '庄司英志「クリスマス直前ライブ」',
    date: '2024-12-22',
    time: '18:00 開演',
    place: '下北沢SHELTER',
    price: '前売り 3,200円',
    status: 'soldout',
    note: '完売御礼！キャンセル待ちのみ受付中'
  }
];