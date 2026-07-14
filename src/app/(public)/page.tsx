import { HeroSection } from "@/components/home/hero-section";
import { PopularCategories } from "@/components/home/popular-categories";
import { FeaturedProducts } from "@/components/home/featured-products";
import { VerifiedSuppliers } from "@/components/home/verified-suppliers";
import { TrendingProducts } from "@/components/home/trending-products";
import { PopularCountries } from "@/components/home/popular-countries";
import { TradeServicesSection } from "@/components/home/trade-services";
import { SuccessStories } from "@/components/home/success-stories";
import { BlogPreview } from "@/components/home/blog-preview";
import { Testimonials } from "@/components/home/testimonials";
import { Statistics } from "@/components/home/statistics";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularCategories />
      <FeaturedProducts />
      <VerifiedSuppliers />
      <TrendingProducts />
      <PopularCountries />
      <TradeServicesSection />
      <SuccessStories />
      <BlogPreview />
      <Testimonials />
      <Statistics />
      <Newsletter />
    </>
  );
}
