export interface SubCategory {
  title: string;
  items: string[];
  description: string;
}

export interface Category {
  id: string;
  label: string;
  subtitle: string;
  themeColor: string;
  phone: string;
  phoneLabel: string;
  subCategories: SubCategory[];
}
