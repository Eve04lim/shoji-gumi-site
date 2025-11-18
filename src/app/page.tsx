import { HeroSection } from '../components/home/HeroSection';
import { TopicsSection } from '../components/home/TopicsSection';

export default function HomePage() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <TopicsSection />
    </div>
  );
}
