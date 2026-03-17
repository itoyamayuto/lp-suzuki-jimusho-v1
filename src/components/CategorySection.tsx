import { Category } from "@/types";
import CTABar from "./CTABar";

interface CategorySectionProps {
  category: Category;
}

export default function CategorySection({ category }: CategorySectionProps) {
  return (
    <section id={`category-${category.id}`}>
      <div className="bg-white py-12 md:py-16">
        <div className="max-w-[1080px] mx-auto px-5">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: category.themeColor }}>
              {category.label}
            </h2>
            <p className="text-sm text-text-light">{category.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {category.subCategories.map((sub, i) => (
              <div
                key={i}
                className="border rounded-xl p-6"
                style={{ borderColor: `${category.themeColor}33` }}
              >
                <h3
                  className="text-lg font-bold mb-4 pb-2 border-b-2"
                  style={{ color: category.themeColor, borderColor: category.themeColor }}
                >
                  {sub.title}
                </h3>
                <ul className="space-y-2 mb-4">
                  {sub.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-text">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill={category.themeColor}
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-text leading-relaxed">{sub.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <CTABar
        phone={category.phone}
        phoneLabel={category.phoneLabel}
        themeColor={category.themeColor}
      />
    </section>
  );
}
