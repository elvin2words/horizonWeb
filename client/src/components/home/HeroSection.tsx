import { useTranslation } from "@/lib/i18n";
import { Link } from "wouter";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const { t } = useTranslation();
  const [bgIndex, setBgIndex] = useState(0);
  
  // Array of Victoria Falls background images for dynamic backdrop
  const backgroundImages = [
    '/2A82A08B-0080-45D7-ADC2-575E334C8471.png',
    '/1830EB61-A9D1-4AEF-9A5D-3FF9E7891BCD.png'
  ];

  // Change background image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Apply transition effect
  const heroStyle = {
    backgroundImage: `url('${backgroundImages[bgIndex]}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    transition: 'background-image 1.5s ease-in-out'
  };
  
  return (
    <section className="relative h-[60vh] md:h-[70vh] bg-cover bg-center" style={heroStyle}>
      {/* Overlay with gradient for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral/30 via-neutral/40 to-neutral/60"></div>
      
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          {t("home.hero.title")}
        </h1>
        <p className="text-xl md:text-2xl mb-8 drop-shadow-md">
          {t("home.hero.subtitle")}
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Link href="/bookings">
            <button className="bg-primary hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full transition">
              {t("common.bookNow")}
            </button>
          </Link>
          <Link href="/maps">
            <button className="bg-secondary hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full transition">
              {t("common.exploreMaps")}
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
