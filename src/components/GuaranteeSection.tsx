export default function GuaranteeSection() {
  return (
    <section className="bg-main-blue-light py-12 md:py-16">
      <div className="max-w-[1080px] mx-auto px-5">
        <h2 className="text-center text-xl md:text-2xl font-bold text-text leading-relaxed mb-2">
          <span className="inline-block bg-blue-dark text-white text-sm px-4 py-1 rounded-full mb-3">
            だから、SUZUKI事務所では
          </span>
          <br />
          お客さまの利益を超える
          <br className="md:hidden" />
          <span className="text-blue-sub">司法書士費用</span>は
          <span className="text-blue-sub">いただきません</span>
        </h2>
        <div className="mt-8 md:flex md:items-center md:gap-10">
          <div className="flex-shrink-0 mx-auto mb-6 md:mb-0">
            <div className="w-40 h-40 rounded-full bg-blue-dark flex items-center justify-center text-white text-center leading-relaxed">
              <span>
                <span className="block text-sm">安心の</span>
                <span className="block text-lg font-bold">費用保証</span>
                <span className="block text-sm">制度</span>
              </span>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-blue-dark mb-3">
              お客さまにとってプラスになる解決を目指します
            </h3>
            <p className="text-sm leading-relaxed text-text">
              SUZUKI事務所では、お客さまの利益を最優先に考えています。万が一、獲得した利益よりも司法書士費用が上回る場合は、超過分の費用はいただきません。安心してご相談ください。
            </p>
            <p className="text-sm leading-relaxed text-text mt-3">
              「すぐには費用を用意できない」という方も、SUZUKI事務所なら気軽にご依頼いただけます。費用のお支払いは、問題解決後の分割払いにも対応しています。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
