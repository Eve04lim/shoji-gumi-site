import Image from 'next/image';
import { Member, MemberRole } from '../../types/member';

// 役割別のカラーテーマ設定
const roleConfig: Record<MemberRole, { 
  bgColor: string; 
  borderColor: string; 
  iconBg: string; 
  icon: string;
  badgeColor: string;
}> = {
  comedian: {
    bgColor: 'bg-gradient-to-br from-red-50 to-orange-50',
    borderColor: 'border-red-300',
    iconBg: 'bg-red-500',
    icon: '🎭',
    badgeColor: 'bg-red-500 text-white'
  },
  manager: {
    bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
    borderColor: 'border-blue-300',
    iconBg: 'bg-blue-500',
    icon: '📋',
    badgeColor: 'bg-blue-500 text-white'
  },
  writer: {
    bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
    borderColor: 'border-green-300',
    iconBg: 'bg-green-500',
    icon: '✏️',
    badgeColor: 'bg-green-500 text-white'
  },
  video: {
    bgColor: 'bg-gradient-to-br from-purple-50 to-violet-50',
    borderColor: 'border-purple-300',
    iconBg: 'bg-purple-500',
    icon: '🎬',
    badgeColor: 'bg-purple-500 text-white'
  },
  designer: {
    bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50',
    borderColor: 'border-pink-300',
    iconBg: 'bg-pink-500',
    icon: '🎨',
    badgeColor: 'bg-pink-500 text-white'
  },
  web: {
    bgColor: 'bg-gradient-to-br from-yellow-50 to-orange-50',
    borderColor: 'border-yellow-300',
    iconBg: 'bg-yellow-500',
    icon: '💻',
    badgeColor: 'bg-yellow-500 text-white'
  },
  other: {
    bgColor: 'bg-gradient-to-br from-gray-50 to-slate-50',
    borderColor: 'border-gray-300',
    iconBg: 'bg-gray-500',
    icon: '⭐',
    badgeColor: 'bg-gray-500 text-white'
  }
};

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  const config = roleConfig[member.role];

  return (
    <div className={`rounded-2xl border-2 p-6 shadow-lg transition-all hover:shadow-xl hover:-translate-y-1
                   ${config.bgColor} ${config.borderColor} 
                   ${member.isLeader ? 'ring-2 ring-red-400 ring-opacity-50' : ''}`}>
      
      {/* リーダーバッジ */}
      {member.isLeader && (
        <div className="mb-4 flex justify-center">
          <span className="rounded-full bg-red-500 px-4 py-1 text-sm font-bold text-white">
            🏆 リーダー
          </span>
        </div>
      )}

      {/* アバター */}
      <div className="mb-4 flex justify-center">
        <div className={`flex h-20 w-20 items-center justify-center rounded-full text-3xl
                        ${config.iconBg} shadow-md`}>
          {member.imageUrl ? (
            <Image
              src={member.imageUrl} 
              alt={member.name}
              width={80}
              height={80}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <span className="text-white">{config.icon}</span>
          )}
        </div>
      </div>

      {/* 名前とタイトル */}
      <div className="mb-4 text-center">
        <h3 className="mb-1 text-xl font-bold text-gray-900">
          {member.name}
        </h3>
        {member.title && (
          <span className={`inline-block rounded-full px-3 py-1 text-sm font-medium
                          ${config.badgeColor}`}>
            {member.title}
          </span>
        )}
      </div>

      {/* 説明文 */}
      <p className="mb-4 text-sm text-gray-700 leading-relaxed">
        {member.description}
      </p>

      {/* SNSリンク */}
      {member.sns && (
        <div className="flex justify-center space-x-3">
          {member.sns.x && (
            <a
              href={member.sns.x}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white 
                       transition-all hover:bg-gray-800 hover:scale-110"
              title="X (Twitter)"
            >
              <span className="text-xs">𝕏</span>
            </a>
          )}
          {member.sns.instagram && (
            <a
              href={member.sns.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r 
                       from-purple-500 to-pink-500 text-white transition-all hover:scale-110"
              title="Instagram"
            >
              <span className="text-xs">📷</span>
            </a>
          )}
          {member.sns.youtube && (
            <a
              href={member.sns.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-red-600 text-white 
                       transition-all hover:bg-red-700 hover:scale-110"
              title="YouTube"
            >
              <span className="text-xs">▶</span>
            </a>
          )}
          {member.sns.tiktok && (
            <a
              href={member.sns.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white 
                       transition-all hover:bg-gray-800 hover:scale-110"
              title="TikTok"
            >
              <span className="text-xs">🎵</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}