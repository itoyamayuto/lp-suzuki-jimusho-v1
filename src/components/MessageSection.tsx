const stats = [
  { label: "実績", value: "3,000", unit: "件以上" },
  { label: "満足度", value: "96", unit: "%以上" },
  { label: "相談料", value: "0", unit: "円" },
  { label: "設立", value: "10", unit: "年以上" },
];

export default function MessageSection() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-[1080px] mx-auto px-5">
        <div className="md:flex md:items-start md:gap-10">
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-bold text-text leading-relaxed mb-2">
              <span className="block text-sm font-normal text-text-light mb-1">
                SUZUKI事務所は
              </span>
              <span className="text-blue-dark">
                お客さまに寄り添う
                <br className="md:hidden" />
                司法書士事務所です。
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-text mt-4">
              司法書士法人SUZUKI事務所は、「お客さまの悩みに真摯に向き合い、最善の解決策を提供する」という理念のもと、新宿を拠点に多くのお客さまの法律問題を解決してまいりました。
            </p>
            <p className="text-sm leading-relaxed text-text mt-3">
              借金問題、不動産登記、会社設立、相続など、日々の暮らしやビジネスで直面するさまざまな法律問題について、経験豊富な司法書士が丁寧にサポートいたします。
            </p>
            <p className="text-sm text-text-light mt-4">
              司法書士 鈴木 一郎（東京司法書士会所属）
            </p>
          </div>
          {/* TODO: 実画像に差し替え */}
          <div className="mt-6 md:mt-0 flex-shrink-0 w-full md:w-[260px] h-[200px] bg-main-blue-light rounded-xl flex items-center justify-center text-text-light text-sm">
            [ 代表司法書士写真 ]
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-main-blue-light rounded-lg py-5 px-4 text-center"
            >
              <span className="block text-xs text-text-light">{stat.label}</span>
              <span className="text-3xl font-bold text-blue-dark font-[family-name:var(--font-heading)]">
                {stat.value}
              </span>
              <span className="text-xs text-text ml-1">{stat.unit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
