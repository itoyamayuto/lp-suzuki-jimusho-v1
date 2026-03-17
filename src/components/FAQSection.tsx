"use client";

import { useState } from "react";

const faqData = [
  {
    question: "SUZUKI事務所ではどのようなサービスを取り扱っていますか？",
    answer:
      "債務整理（任意整理・自己破産・過払い金返還請求）、不動産登記（所有権移転・抵当権設定抹消・相続登記）、商業登記（会社設立・役員変更・定款変更・本店移転・増資減資）、相続（遺言書作成・遺産分割協議書・贈与・民事信託・相続放棄）など、幅広い法律手続きに対応しております。",
  },
  {
    question: "費用が心配です。相談だけでもお金がかかりますか？",
    answer:
      "初回のご相談は無料です。ご相談の段階で費用が発生することはございません。正式にご依頼いただく際には、事前に費用のお見積りを丁寧にご説明いたします。また、債務整理については、お客さまの利益を超える費用はいただかない保証制度を設けております。",
  },
  {
    question: "相談にはどのくらい時間がかかりますか？",
    answer:
      "初回のご相談は30分〜1時間程度を目安にしております。ご相談内容によって前後しますが、お客さまのお話を十分にお伺いした上で、解決方法をご提案いたします。事前にお電話でご予約いただくと、スムーズにご案内できます。",
  },
  {
    question: "相談内容が外部に漏れることはありませんか？",
    answer:
      "司法書士には法律で守秘義務が課せられております。ご相談内容が外部に漏れることは一切ございません。郵便物の差出人名についても配慮が可能ですので、ご家族や職場に知られたくない方もご安心ください。",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-blue-lighter py-12 md:py-16">
      <div className="max-w-[800px] mx-auto px-5">
        <h2 className="text-center text-xl md:text-2xl font-bold text-text mb-8">
          よくあるご質問
        </h2>
        <div className="space-y-3">
          {faqData.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-start gap-3 p-5 text-left hover:bg-main-blue-light/50 transition-colors"
              >
                <span className="flex-shrink-0 w-7 h-7 bg-blue-dark text-white rounded-full flex items-center justify-center text-sm font-bold">
                  Q
                </span>
                <span className="flex-1 text-sm font-bold text-text pt-0.5">
                  {faq.question}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className={`w-5 h-5 text-text-light flex-shrink-0 mt-1 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5">
                  <div className="flex items-start gap-3 pt-3 border-t border-border">
                    <span className="flex-shrink-0 w-7 h-7 bg-main-blue text-white rounded-full flex items-center justify-center text-sm font-bold">
                      A
                    </span>
                    <p className="text-sm text-text leading-relaxed pt-0.5">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
