import { HeroSection } from "@/components/home/hero-section";
import { PopularCategories } from "@/components/home/popular-categories";
import { FeaturedProducts } from "@/components/home/featured-products";
import { VerifiedSuppliers } from "@/components/home/verified-suppliers";
import { TrendingProducts } from "@/components/home/trending-products";
import { PopularCountries } from "@/components/home/popular-countries";
import { BlogPreview } from "@/components/home/blog-preview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PopularCategories />
      <FeaturedProducts />
      <VerifiedSuppliers />
      <TrendingProducts />
      <PopularCountries />
      <BlogPreview />
    </>
  );
}
