import HeroSection from '@/components/sections/hero-section';
import TrustSignalsBar from '@/components/sections/trust-signals-bar';
import SpecialtiesSection from '@/components/sections/specialties-section';
import DoctorsSection from '@/components/sections/doctors-section';
import FacilitiesSection from '@/components/sections/facilities-section';
import AiFeaturesSection from '@/components/sections/ai-features-section';
import InsuranceSection from '@/components/sections/insurance-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <TrustSignalsBar />
      <SpecialtiesSection />
      <AiFeaturesSection />
      <DoctorsSection />
      <FacilitiesSection />
      <InsuranceSection />
    </div>
  );
}
