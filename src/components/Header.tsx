export default function Header() {
  return (
    <header className="bg-white border-b-[3px] border-blue-dark flex items-center justify-between px-5 py-3">
      <a href="#">
        <div>
          <span className="text-xl font-bold text-blue-dark tracking-wide font-[family-name:var(--font-heading)]">
            司法書士法人 SUZUKI事務所
          </span>
          <span className="block text-xs font-normal text-text-light">
            東京司法書士会所属
          </span>
        </div>
      </a>
      <div className="hidden md:block text-right">
        <a href="tel:03-5269-4230" className="text-2xl font-bold text-blue-dark tracking-wide">
          03-5269-4230
        </a>
        <span className="block text-xs text-text-light">平日 10:00〜17:00 対応</span>
      </div>
    </header>
  );
}
