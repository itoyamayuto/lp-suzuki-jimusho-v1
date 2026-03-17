interface CTABarProps {
  phone: string;
  phoneLabel: string;
  themeColor: string;
}

export default function CTABar({ phone, phoneLabel, themeColor }: CTABarProps) {
  return (
    <div className="py-8" style={{ backgroundColor: themeColor }}>
      <div className="max-w-[1080px] mx-auto px-5 flex flex-col md:flex-row items-center justify-center gap-4">
        <div className="text-center md:text-left">
          <p className="text-white text-sm mb-1">電話で相談を申し込む</p>
          <a
            href={`tel:${phone.replace(/-/g, "")}`}
            className="flex items-center justify-center gap-2 text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
            </svg>
            <span className="text-3xl font-bold font-[family-name:var(--font-heading)]">
              {phone}
            </span>
          </a>
          <p className="text-white/80 text-xs mt-1">{phoneLabel} / 平日10時〜17時</p>
        </div>
        <a
          href="#form"
          className="flex items-center justify-center gap-2 bg-white font-bold py-3 px-8 rounded-lg text-sm hover:opacity-90 transition-opacity"
          style={{ color: themeColor }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
            <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
          </svg>
          Webから相談を申し込む
        </a>
      </div>
    </div>
  );
}
