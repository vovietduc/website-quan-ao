import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import NewArrival from "../components/home/NewArrival";
import BestSeller from "../components/home/BestSeller";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <>
      
      <HeroSection />
      <NewArrival />
      <BestSeller />
      <Footer />
    </>
  );
}