"use client";

import { useState } from "react";
import { categories } from "@/data/categories";

export default function FormSection() {
  const [activeTab, setActiveTab] = useState(0);
  const active = categories[activeTab];

  return (
    <section id="form" className="bg-main-blue-light py-12 md:py-16">
      <div className="max-w-[800px] mx-auto px-5">
        <h2 className="text-center text-xl md:text-2xl font-bold text-blue-dark mb-8">
          Webから無料相談を申し込む
        </h2>

        {/* タブ */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                activeTab === i
                  ? "text-white"
                  : "bg-white text-text-light hover:bg-blue-light/30"
              }`}
              style={activeTab === i ? { backgroundColor: cat.themeColor } : undefined}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* フォーム */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-white rounded-xl p-6 md:p-8 shadow-sm"
        >
          <h3
            className="text-lg font-bold mb-6 pb-3 border-b-2"
            style={{ color: active.themeColor, borderColor: active.themeColor }}
          >
            {active.label}のご相談
          </h3>

          {/* 相談内容 */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-text mb-2">
              ご相談内容
              <span className="text-xs font-normal text-text-light ml-2">（複数選択可）</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {active.subCategories.map((sub, i) => (
                <label key={i} className="flex items-center gap-2 text-sm text-text cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-dark"
                    defaultChecked={i === 0}
                  />
                  {sub.title}
                </label>
              ))}
            </div>
          </div>

          {/* お名前 */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-text mb-2">
              お名前
              <span className="text-xs text-white bg-blue-sub rounded px-1.5 py-0.5 ml-2">必須</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="姓（カタカナ）"
                className="border border-border rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:border-main-blue"
              />
              <input
                type="text"
                placeholder="名（カタカナ）"
                className="border border-border rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:border-main-blue"
              />
            </div>
          </div>

          {/* 生年月日 */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-text mb-2">生年月日</label>
            <div className="grid grid-cols-3 gap-3">
              <select className="border border-border rounded-lg px-3 py-3 text-sm w-full focus:outline-none focus:border-main-blue bg-white">
                <option value="">年</option>
                {Array.from({ length: 80 }, (_, i) => 2006 - i).map((y) => (
                  <option key={y} value={y}>{y}年</option>
                ))}
              </select>
              <select className="border border-border rounded-lg px-3 py-3 text-sm w-full focus:outline-none focus:border-main-blue bg-white">
                <option value="">月</option>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>{m}月</option>
                ))}
              </select>
              <select className="border border-border rounded-lg px-3 py-3 text-sm w-full focus:outline-none focus:border-main-blue bg-white">
                <option value="">日</option>
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>{d}日</option>
                ))}
              </select>
            </div>
          </div>

          {/* 電話番号 */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-text mb-2">
              お電話番号
              <span className="text-xs text-white bg-blue-sub rounded px-1.5 py-0.5 ml-2">必須</span>
            </label>
            <input
              type="tel"
              placeholder="090-1234-5678"
              className="border border-border rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:border-main-blue"
            />
          </div>

          {/* 同意 */}
          <div className="mb-6">
            <label className="flex items-start gap-2 text-sm text-text cursor-pointer">
              <input type="checkbox" className="w-4 h-4 mt-0.5 accent-blue-dark" />
              <span>
                <a href="#" className="text-blue-sub underline">プライバシーポリシー</a>
                に同意の上、送信します。
              </span>
            </label>
          </div>

          {/* 送信ボタン */}
          <button
            type="submit"
            className="w-full text-white font-bold py-4 rounded-lg text-base hover:opacity-90 transition-opacity"
            style={{ backgroundColor: active.themeColor }}
          >
            無料相談を申し込む
          </button>
        </form>
      </div>
    </section>
  );
}
