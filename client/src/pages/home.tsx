import HeroSection from "@/components/home/HeroSection";
import FeatureOverview from "@/components/home/FeatureOverview";
import BookingSection from "@/components/bookings/BookingSection";
import MapsSection from "@/components/maps/MapsSection";
import SafetySection from "@/components/safety/SafetySection";
import ItineraryPlanner from "@/components/itinerary/ItineraryPlanner";
import SocialShare from "@/components/shared/SocialShare";
import { useEffect } from "react";

const Home = () => {
  // Set proper page title
  useEffect(() => {
    document.title = "Horizon - Victoria Falls Travel";
  }, []);

  return (
    <>
      <HeroSection />
      <FeatureOverview />
      <BookingSection />
      <MapsSection />
      <SafetySection />
      <ItineraryPlanner />
      <SocialShare />
    </>
  );
};

export default Home;
