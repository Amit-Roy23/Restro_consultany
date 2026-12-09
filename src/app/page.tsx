import { BrandPartners } from "@/components/sections/biz/BrandPartners";
import { HospiverseSection } from "@/components/sections/biz/HospiverseSection";
import { MoreWays } from "@/components/sections/biz/MoreWays";
import { MottoBand } from "@/components/sections/biz/MottoBand";
import { FocusAreas } from "@/components/sections/biz/FocusAreas";
import { LaunchDiary } from "@/components/sections/biz/LaunchDiary";
import { SupportPromise } from "@/components/sections/biz/SupportPromise";
import { ChefShowcase } from "@/components/sections/biz/ChefShowcase";
import { TeamDahi } from "@/components/sections/biz/TeamDahi";
import { TeamSection } from "@/components/sections/biz/TeamSection";
import { VideoStories } from "@/components/sections/biz/VideoStories";
import { VisionSection } from "@/components/sections/biz/VisionSection";
import { WhySection } from "@/components/sections/biz/WhySection";
import { InteriorsTeaser } from "@/components/sections/interiors/InteriorsExterior";
import { AboutSection } from "@/components/sections/home/AboutSection";
import { AskSection } from "@/components/sections/home/AskSection";
import { Clients } from "@/components/sections/home/Clients";
import { BrandBand } from "@/components/sections/home/BrandBand";
import { Hero } from "@/components/sections/home/Hero";
import { Projects } from "@/components/sections/home/Projects";
import { Services } from "@/components/sections/home/Services";
import { Wall } from "@/components/sections/home/Wall";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AskSection />
      <AboutSection />
      <SupportPromise />
      <TeamSection />
      <ChefShowcase />
      <TeamDahi />
      <VideoStories />
      <BrandBand variant="made-easy" />
      <VisionSection />
      <Services />
      <FocusAreas />
      <MoreWays />
      <InteriorsTeaser />
      <Projects />
      <LaunchDiary />
      <Clients />
      <BrandPartners />
      <BrandBand variant="borders" />
      <HospiverseSection />
      <WhySection />
      <Wall />
      <MottoBand />
    </>
  );
}
