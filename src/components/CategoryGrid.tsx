const categories = [
  { id: "saimu", label: "債務整理", icon: "M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { id: "fudousan", label: "不動産登記", icon: "M2.25 21h19.5M3.75 3v18m16.5-18v18M5.25 3h13.5M5.25 21h13.5M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" },
  { id: "shougyou", label: "商業登記", icon: "M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" },
  { id: "souzoku", label: "相続", icon: "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" },
];

export default function CategoryGrid() {
  return (
    <section className="bg-white py-8">
      <div className="max-w-[1080px] mx-auto px-5">
        <h2 className="text-center text-lg font-bold text-text mb-5">
          解決したい<span className="text-blue-sub">お困りごと</span>を
          <span className="text-blue-sub">タップ</span>
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <li key={cat.id}>
              <a
                href={`#category-${cat.id}`}
                className="flex flex-col items-center gap-2 bg-main-blue-light border border-blue-light rounded-lg py-5 px-3 hover:bg-blue-light/30 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-8 h-8 text-blue-dark"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={cat.icon} />
                </svg>
                <span className="text-sm font-bold text-blue-dark">{cat.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
