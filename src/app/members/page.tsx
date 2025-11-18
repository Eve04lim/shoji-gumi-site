import { MemberCard } from '../../components/members/MemberCard';
import { mockMembers } from '../../data/members';

export default function MembersPage() {
  // メンバーを並び替え: リーダー（庄司英志）を先頭に、その後は名前順
  const sortedMembers = [...mockMembers].sort((a, b) => {
    // リーダーを最初に
    if (a.isLeader && !b.isLeader) return -1;
    if (!a.isLeader && b.isLeader) return 1;
    
    // その他は名前順
    return a.name.localeCompare(b.name, 'ja');
  });

  const leader = sortedMembers.find(member => member.isLeader);
  const supportMembers = sortedMembers.filter(member => !member.isLeader);

  return (
    <div className="space-y-12">
      {/* ページヘッダー */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          庄司組メンバー
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          一人お笑い芸人・庄司英志と、それを支える5人のメンバーをご紹介します。
          <br className="hidden md:block" />
          それぞれが異なる専門分野で庄司組の活動を支えています。
        </p>
      </div>

      {/* リーダー（庄司英志）セクション */}
      {leader && (
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl mb-2">
              リーダー
            </h2>
            <p className="text-gray-600">庄司組を率いる一人お笑い芸人</p>
          </div>
          
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <MemberCard member={leader} />
            </div>
          </div>
        </section>
      )}

      {/* サポートメンバーセクション */}
      {supportMembers.length > 0 && (
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl mb-2">
              サポートメンバー
            </h2>
            <p className="text-gray-600">
              庄司英志の活動を多方面から支える専門家集団
            </p>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {supportMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>
      )}

      {/* チーム紹介セクション */}
      <section className="rounded-2xl bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 
                        p-8 text-center border border-gray-200">
        <h3 className="mb-4 text-xl font-bold text-gray-900 md:text-2xl">
          私たちについて
        </h3>
        <p className="mb-6 text-gray-700 leading-relaxed max-w-2xl mx-auto">
          庄司組は「笑いを通じて人々を幸せにする」という共通の目標を持った6人のチームです。
          それぞれが異なる専門分野を持ちながらも、お互いを尊重し合い、
          より良いエンターテイメントを生み出すために日々切磋琢磨しています。
        </p>
        <div className="flex justify-center space-x-4">
          <a
            href="/live"
            className="inline-flex rounded-full bg-red-500 px-6 py-3 font-medium text-white 
                     transition-all hover:bg-red-600 hover:shadow-lg 
                     focus:outline-none focus:ring-4 focus:ring-red-200"
          >
            ライブを見に行く
          </a>
          <a
            href="/contact"
            className="inline-flex rounded-full border-2 border-red-500 bg-white px-6 py-3 
                     font-medium text-red-500 transition-all hover:bg-red-50 hover:shadow-lg
                     focus:outline-none focus:ring-4 focus:ring-red-200"
          >
            お問い合わせ
          </a>
        </div>
      </section>
    </div>
  );
}
