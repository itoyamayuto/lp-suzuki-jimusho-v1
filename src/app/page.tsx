import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import FeatureBar from "@/components/FeatureBar";
import AnxietySection from "@/components/AnxietySection";
import GuaranteeSection from "@/components/GuaranteeSection";
import ServiceFeatureCards from "@/components/ServiceFeatureCards";
import MessageSection from "@/components/MessageSection";
import CategorySection from "@/components/CategorySection";
import FormSection from "@/components/FormSection";
import FlowSection from "@/components/FlowSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import StickyBottomCTA from "@/components/StickyBottomCTA";
import { categories } from "@/data/categories";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <CategoryGrid />
      <FeatureBar />
      <AnxietySection />
      <GuaranteeSection />
      <ServiceFeatureCards />
      <MessageSection />
      {categories.map((cat) => (
        <CategorySection key={cat.id} category={cat} />
      ))}
      <FormSection />
      <FlowSection />
      <FAQSection />
      <Footer />
      <StickyBottomCTA />
    </>
  );
}
