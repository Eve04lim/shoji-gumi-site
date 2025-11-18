export type MemberRole =
  | 'comedian'     // 庄司英志本人
  | 'manager'      // マネージャー
  | 'writer'       // 構成作家
  | 'video'        // 映像担当
  | 'designer'     // デザイナー
  | 'web'          // Web担当
  | 'other';       // その他

export type Member = {
  id: string;
  name: string;
  role: MemberRole;
  title?: string;         // 画面に出す肩書き（例：「構成作家」「マネージャー」など）
  description: string;    // 紹介文（1〜3文程度）
  imageUrl?: string;      // 後で画像に差し替えられるようにプレースホルダー
  sns?: {
    x?: string;           // X (旧Twitter)
    instagram?: string;   // Instagram
    youtube?: string;     // YouTube
    tiktok?: string;      // TikTok
  };
  isLeader?: boolean;     // 庄司英志を true にするなど
};