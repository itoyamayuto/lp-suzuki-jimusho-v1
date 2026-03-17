const graphData = [
  {
    title: "司法書士は費用が\nかかりそうだと思う",
    percentage: 78.7,
    color: "#2a6bbb",
    label: "そう思う・どちらかといえばそう思う",
  },
  {
    title: "司法書士への相談に\nためらいを感じる",
    percentage: 63.0,
    color: "#6eb0de",
    label: "ためらう・どちらともいえない",
  },
  {
    title: "司法書士には\n近寄りがたいイメージがある",
    percentage: 77.6,
    color: "#1a5681",
    label: "そう思う・どちらかといえばそう思う",
  },
];

function PieChart({ percentage, color }: { percentage: number; color: string }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const filled = (percentage / 100) * circumference;
  const empty = circumference - filled;

  return (
    <svg viewBox="0 0 128 128" className="w-28 h-28 mx-auto">
      <circle cx="64" cy="64" r={radius} fill="none" stroke="#e0e0e0" strokeWidth="14" />
      <circle
        cx="64"
        cy="64"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="14"
        strokeDasharray={`${filled} ${empty}`}
        strokeDashoffset={circumference / 4}
        strokeLinecap="round"
      />
      <text x="64" y="60" textAnchor="middle" fontSize="22" fontWeight="bold" fill={color}>
        {percentage}
      </text>
      <text x="64" y="78" textAnchor="middle" fontSize="12" fill={color}>
        %
      </text>
    </svg>
  );
}

export default function AnxietySection() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-[1080px] mx-auto px-5">
        <h2 className="text-center text-xl md:text-2xl font-bold text-text leading-relaxed mb-3">
          <span className="block">司法書士や法律の専門家に対して</span>
          <span className="text-2xl md:text-[1.7rem] block mt-1">
            よくお聞きする<span className="text-blue-sub">不安</span>や
            <span className="text-blue-sub">疑問</span>...
          </span>
        </h2>
        <div className="bg-main-blue-light rounded-lg p-5 text-center text-sm text-text leading-loose mb-6">
          司法書士に相談したらお金がかかりそう...<br />
          こんなこと司法書士に相談してもいいのかな...<br />
          手続きが難しそうで不安...
        </div>
        <p className="text-center text-sm md:text-base text-text mb-8">
          実際、司法書士や法律の専門家に相談するのは<br />
          <span className="text-lg font-bold text-blue-dark">「ハードルが高い」</span>
          と感じている方は多いのです。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {graphData.map((data, i) => (
            <div key={i} className="text-center">
              <p className="text-sm font-bold text-text mb-3 whitespace-pre-line leading-relaxed">
                {data.title.split("\n").map((line, j) => (
                  <span key={j}>
                    {j > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
              <PieChart percentage={data.percentage} color={data.color} />
              <p className="text-xs text-text-light mt-2">{data.label}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-light text-center mt-6">
          ※ 当事務所独自調査（2024年実施・回答者500名）
        </p>
      </div>
    </section>
  );
}
