import Hero from '../components/Hero'
import AboutUsSection from '../components/AboutUsSection'
import IntroSection from '../components/IntroSection'
import ActivitiesSection from '../components/ActivitiesSection'
import TourPackagesSection from '../components/TourPackagesSection'
import TravelStoriesSection from '../components/TravelStoriesSection'
import OurIslandSection from '../components/OurIslandSection'
import HowItWorksSection from '../components/HowItWorksSection'
import ThingsToDoSection from '../components/ThingsToDoSection'
import WhyTravelSection from '../components/WhyTravelSection'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutUsSection />
      <IntroSection />
      <ActivitiesSection />
      <TourPackagesSection />
      <TravelStoriesSection />
      <OurIslandSection />
      <HowItWorksSection />
      <ThingsToDoSection />
      <WhyTravelSection />
    </main>
  )
}
