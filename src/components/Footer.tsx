export default function Footer() {
  return (
    <footer className="bg-footer-bg text-white py-10">
      <div className="max-w-[1080px] mx-auto px-5">
        <div className="md:flex md:justify-between md:items-start gap-8">
          <div>
            <p className="text-lg font-bold font-[family-name:var(--font-heading)] mb-1">
              司法書士法人 SUZUKI事務所
            </p>
            <p className="text-xs text-white/70 mb-4">東京司法書士会所属</p>
            <p className="text-xs text-white/80 leading-relaxed">
              〒160-0007<br />
              東京都新宿区荒木町3番地 馬場ビル
            </p>
          </div>
          <div className="mt-6 md:mt-0 md:text-right">
            <p className="text-xs text-white/70 mb-1">お問い合わせ</p>
            <p className="mb-1">
              <a href="tel:03-5269-4230" className="text-lg font-bold hover:opacity-80 transition-opacity">
                03-5269-4230
              </a>
              <span className="text-xs text-white/70 ml-2">債務整理専用</span>
            </p>
            <p className="mb-2">
              <a href="tel:03-5269-4231" className="text-lg font-bold hover:opacity-80 transition-opacity">
                03-5269-4231
              </a>
              <span className="text-xs text-white/70 ml-2">債務整理以外</span>
            </p>
            <p className="text-xs text-white/70">受付時間：平日10時〜17時</p>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-6 text-center">
          <p className="text-xs text-white/60">
            &copy; 司法書士法人 SUZUKI事務所 2024 - 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
