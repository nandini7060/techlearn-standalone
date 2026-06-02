import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustMetrics } from "@/components/sections/TrustMetrics";
import { CareerPathFinder } from "@/components/sections/CareerPathFinder";
import { Accreditation } from "@/components/sections/Accreditation";
import { UniversityMarquee } from "@/components/sections/UniversityMarquee";
import { Programs } from "@/components/sections/Programs";
import { FeaturedCourses } from "@/components/sections/FeaturedCourses";
import { CompetitorTable } from "@/components/sections/CompetitorTable";
import { PlacementSlider } from "@/components/sections/PlacementSlider";
import { FAQ } from "@/components/sections/FAQ";
import { CallbackWidget } from "@/components/sections/CallbackWidget";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />
      <Hero />
      <TrustMetrics />
      <CareerPathFinder />
      <Accreditation />
      <UniversityMarquee />
      <Programs />
      <FeaturedCourses />
      <CompetitorTable />
      <PlacementSlider />
      <FAQ />
      <CallbackWidget />
      <Footer />
    </main>
  );
}
