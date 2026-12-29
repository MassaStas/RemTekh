import { CtaBand } from "@/components/CtaBand";
import { DiagnoseWidget } from "@/components/home/DiagnoseWidget";
import { FaqSection } from "@/components/home/FaqSection";
import { Hero } from "@/components/home/Hero";
import { PriceTeaser } from "@/components/home/PriceTeaser";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { StepsSection, WhyUs } from "@/components/home/Steps";
import { getApprovedReviews, getFaq, getPriceList, getServices, getSymptomMap } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, allReviews, faq, priceList, symptomMap] = await Promise.all([
    getServices(),
    getApprovedReviews(),
    getFaq(),
    getPriceList(),
    getSymptomMap(),
  ]);

  const reviews = allReviews.slice(0, 3);
  const average = allReviews.length
    ? allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length
    : 0;

  return (
    <>
      <Hero />
      <ServicesGrid services={services} />
      <DiagnoseWidget
        services={services.map((service) => ({
          slug: service.slug,
          name: service.short,
          icon: service.icon,
          fromPrice: service.fromPrice,
          repairTime: service.repairTime,
          warrantyMonths: service.warrantyMonths,
        }))}
        symptoms={symptomMap}
      />
      <StepsSection />
      <WhyUs />
      <PriceTeaser priceList={priceList} />
      <ReviewsSection reviews={reviews} total={allReviews.length} average={average} />
      <FaqSection items={faq} />
      <CtaBand />
    </>
  );
}
