export function Footer() {
  return (
    <footer className="mt-10 border-t bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-xs text-gray-500 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">庄司組</p>
          <p>一人お笑い芸人・庄司英志と、それを支える5人の公式サイト</p>
        </div>
        <div className="flex gap-4">
          <span>© {new Date().getFullYear()} Shoji-gumi</span>
          <a href="#" className="hover:underline">
            プライバシーポリシー（仮）
          </a>
        </div>
      </div>
    </footer>
  );
}
