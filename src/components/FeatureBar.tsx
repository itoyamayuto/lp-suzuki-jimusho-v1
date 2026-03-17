const features = [
  { label: "平日", value: "10〜17時", unit: "対応" },
  { label: "新宿区", value: "四谷三丁目", unit: "駅徒歩3分" },
  { label: "相談実績", value: "3,000", unit: "件以上" },
];

export default function FeatureBar() {
  return (
    <div className="bg-blue-dark py-5">
      <div className="max-w-[1080px] mx-auto px-5">
        <ul className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10">
          {features.map((feat, i) => (
            <li key={i} className="text-center text-white">
              <span className="text-xs block">{feat.label}</span>
              <span className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                {feat.value}
              </span>
              <span className="text-xs ml-1">{feat.unit}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
