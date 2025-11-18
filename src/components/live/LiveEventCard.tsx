import { LiveEvent } from '../../types/live';

const statusConfig = {
  scheduled: {
    label: '開催予定',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
    icon: '📅'
  },
  soldout: {
    label: '完売',
    bgColor: 'bg-red-100', 
    textColor: 'text-red-700',
    icon: '🎫'
  },
  finished: {
    label: '終了',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-600',
    icon: '✅'
  }
} as const;

interface LiveEventCardProps {
  event: LiveEvent;
}

export function LiveEventCard({ event }: LiveEventCardProps) {
  const config = event.status ? statusConfig[event.status] : statusConfig.scheduled;
  
  const formattedDate = new Date(event.date).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short'
  });

  const isUpcoming = event.status !== 'finished';
  const canPurchase = event.status === 'scheduled' && event.url;

  return (
    <div className={`rounded-2xl border-2 bg-white p-6 shadow-lg transition-all hover:shadow-xl 
                   ${isUpcoming ? 'border-red-200 hover:border-red-300' : 'border-gray-200'}`}>
      
      {/* ヘッダー: 日付とステータス */}
      <div className="mb-4 flex items-start justify-between">
        <div className="space-y-1">
          <time className="text-2xl font-bold text-gray-900" dateTime={event.date}>
            {formattedDate}
          </time>
          {event.time && (
            <p className="text-sm text-gray-600">{event.time}</p>
          )}
        </div>
        
        <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium
                        ${config.bgColor} ${config.textColor}`}>
          <span>{config.icon}</span>
          {config.label}
        </span>
      </div>

      {/* イベントタイトル */}
      <h3 className="mb-3 text-xl font-bold text-gray-900 leading-tight">
        {event.title}
      </h3>

      {/* 会場情報 */}
      <div className="mb-4 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-gray-500">📍</span>
          <span className="font-medium text-gray-700">{event.place}</span>
        </div>
        
        {event.price && (
          <div className="flex items-center gap-2">
            <span className="text-gray-500">💰</span>
            <span className="text-sm text-gray-600">{event.price}</span>
          </div>
        )}
      </div>

      {/* ノート */}
      {event.note && (
        <div className="mb-4 rounded-lg bg-yellow-50 p-3">
          <p className="text-sm text-yellow-800">
            <span className="mr-1">ℹ️</span>
            {event.note}
          </p>
        </div>
      )}

      {/* チケット購入ボタン（該当する場合のみ） */}
      {canPurchase && (
        <div className="mt-6">
          <a
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-full bg-red-500 py-3 text-center font-medium text-white 
                     transition-all hover:bg-red-600 hover:shadow-lg 
                     focus:outline-none focus:ring-4 focus:ring-red-200"
          >
            チケット購入・詳細を見る →
          </a>
        </div>
      )}

      {/* 完売の場合の表示 */}
      {event.status === 'soldout' && (
        <div className="mt-4 text-center">
          <span className="inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-medium text-red-700">
            完売しました
          </span>
        </div>
      )}
    </div>
  );
}