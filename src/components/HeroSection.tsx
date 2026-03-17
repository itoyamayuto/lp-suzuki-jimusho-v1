export default function HeroSection() {
  return (
    <section className="relative bg-blue-light overflow-hidden">
      <div className="max-w-[1080px] mx-auto px-5 py-10 md:py-16 md:flex md:items-center md:gap-10">
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold leading-relaxed text-blue-dark">
            <span className="block">債務整理、不動産登記、</span>
            <span className="block">商業登記、遺言・相続等に</span>
            <span className="block">お困りの方は</span>
            <span className="block text-[1.15em] mt-1">
              ぜひお気軽に
              <span className="text-blue-darker">ご相談ください。</span>
            </span>
          </h1>
          <p className="mt-4 text-sm md:text-base text-text leading-relaxed">
            新宿区四谷三丁目の司法書士事務所が、あなたの暮らしの法律問題を丁寧にサポートいたします。
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <a
              href="tel:03-5269-4230"
              className="flex items-center justify-center gap-2 bg-cta-phone text-white font-bold py-3 px-6 rounded-lg text-base hover:opacity-90 transition-opacity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
              </svg>
              03-5269-4230
            </a>
            <a
              href="#form"
              className="flex items-center justify-center gap-2 bg-cta-web text-white font-bold py-3 px-6 rounded-lg text-base hover:opacity-90 transition-opacity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
                <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
              </svg>
              Webから相談を申し込む
            </a>
          </div>
        </div>
        {/* TODO: 実画像に差し替え */}
        <div className="hidden md:flex flex-shrink-0 w-[320px] h-[280px] bg-white/50 rounded-xl items-center justify-center text-text-light text-sm">
          [ Key Visual Image ]
        </div>
      </div>
    </section>
  );
}
