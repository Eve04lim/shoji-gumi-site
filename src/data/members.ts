import { Member } from '../types/member';

export const mockMembers: Member[] = [
  {
    id: '1',
    name: '庄司英志',
    role: 'comedian',
    title: '一人お笑い芸人',
    description: 'ひとりでツッコミとボケを両方やる新しいスタイルのお笑い芸人。日常の"あるある"を独特の視点で切り取るネタが人気。庄司組のリーダーとして、みんなを笑顔にすることを使命としている。',
    isLeader: true,
    sns: {
      x: 'https://x.com/shoji_eishi',
      instagram: 'https://instagram.com/shoji_eishi',
      youtube: 'https://youtube.com/@shoji_eishi',
      tiktok: 'https://tiktok.com/@shoji_eishi'
    }
  },
  {
    id: '2',
    name: '田中美咲',
    role: 'manager',
    title: 'マネージャー',
    description: '庄司英志の活動を支える敏腕マネージャー。スケジュール管理から営業まで幅広く担当。元々はテレビ局のADから転身し、エンターテイメント業界に精通している。',
    sns: {
      x: 'https://x.com/tanaka_misaki'
    }
  },
  {
    id: '3',
    name: '佐藤健太',
    role: 'writer',
    title: '構成作家',
    description: '庄司英志のネタ作りを支える構成作家。元放送作家で、数々のバラエティ番組を手がけてきた経験を活かし、誰もがクスッと笑える台本作りにこだわっている。',
    sns: {
      instagram: 'https://instagram.com/sato_kenta',
      youtube: 'https://youtube.com/@sato_writer'
    }
  },
  {
    id: '4',
    name: '山田拓也',
    role: 'video',
    title: '映像ディレクター',
    description: 'YouTubeやSNS用の動画制作を担当。撮影から編集まで一手に引き受ける映像のプロ。庄司英志の魅力を映像で最大限に引き出すことに情熱を注いでいる。',
    sns: {
      x: 'https://x.com/yamada_takuya',
      youtube: 'https://youtube.com/@yamada_video'
    }
  },
  {
    id: '5',
    name: '鈴木あかり',
    role: 'designer',
    title: 'グラフィックデザイナー',
    description: 'ポスターやフライヤー、グッズなどのデザインを手がける。ポップで親しみやすいデザインが得意で、庄司組の明るい雰囲気を視覚的に表現している。',
    sns: {
      instagram: 'https://instagram.com/suzuki_akari',
      x: 'https://x.com/suzuki_design'
    }
  },
  {
    id: '6',
    name: '高橋けんじ',
    role: 'web',
    title: 'Webエンジニア',
    description: '公式サイトの制作・運営とSNS戦略を担当。最新技術を駆使して、ファンとの距離を縮めるWebサービスの開発に取り組んでいる。この公式サイトも彼の作品。',
    sns: {
      x: 'https://x.com/takahashi_kenji',
      youtube: 'https://youtube.com/@takahashi_dev'
    }
  }
];