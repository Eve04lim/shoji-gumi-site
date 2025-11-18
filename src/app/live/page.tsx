import { LiveEventCard } from '../../components/live/LiveEventCard';
import { mockLiveEvents } from '../../data/liveEvents';

export default function LivePage() {
  // イベントを日付順でソート（未来のイベントを先に、過去のイベントを後に）
  const sortedEvents = [...mockLiveEvents].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    const now = new Date();
    
    // 未来のイベントと過去のイベントを分ける
    const isAUpcoming = dateA >= now;
    const isBUpcoming = dateB >= now;
    
    if (isAUpcoming && !isBUpcoming) return -1; // Aが未来、Bが過去
    if (!isAUpcoming && isBUpcoming) return 1;  // Aが過去、Bが未来
    
    // 同じカテゴリ内では日付順（未来は昇順、過去は降順）
    if (isAUpcoming) {
      return dateA.getTime() - dateB.getTime(); // 昇順
    } else {
      return dateB.getTime() - dateA.getTime(); // 降順
    }
  });

  const upcomingEvents = sortedEvents.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate >= new Date() || event.status === 'scheduled' || event.status === 'soldout';
  });

  const pastEvents = sortedEvents.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate < new Date() && event.status === 'finished';
  });

  return (
    <div className="space-y-12">
      {/* ページヘッダー */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          ライブ・出演情報
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          庄司英志と庄司組の最新ライブ・イベント情報をお届けします。
          チケット情報や会場詳細もこちらから確認できます。
        </p>
      </div>

      {/* 開催予定のライブ */}
      {upcomingEvents.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              開催予定
            </h2>
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-medium text-white">
              {upcomingEvents.length}件
            </span>
          </div>
          
          <div className="grid gap-6 md:gap-8">
            {upcomingEvents.map((event) => (
              <LiveEventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* 過去のライブ */}
      {pastEvents.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              過去の開催
            </h2>
            <span className="rounded-full bg-gray-500 px-3 py-1 text-sm font-medium text-white">
              {pastEvents.length}件
            </span>
          </div>
          
          <div className="grid gap-6 md:gap-8">
            {pastEvents.map((event) => (
              <LiveEventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* お問い合わせ */}
      <section className="rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 p-8 text-center">
        <h3 className="mb-4 text-xl font-bold text-gray-900">
          お仕事のご依頼・お問い合わせ
        </h3>
        <p className="mb-6 text-gray-600">
          ライブ出演やイベント企画などのご相談は、お気軽にお問い合わせください。
        </p>
        <a
          href="/contact"
          className="inline-flex rounded-full bg-red-500 px-8 py-3 font-medium text-white 
                   transition-all hover:bg-red-600 hover:shadow-lg 
                   focus:outline-none focus:ring-4 focus:ring-red-200"
        >
          お問い合わせフォームへ →
        </a>
      </section>
    </div>
  );
}
