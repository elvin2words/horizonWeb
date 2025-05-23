import { useTranslation } from "@/lib/i18n";
import { Link } from "wouter";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const { t } = useTranslation();
  const [bgIndex, setBgIndex] = useState(0);
  
  // Array of Victoria Falls background images for dynamic backdrop
  const backgroundImages = [
    'https://images.unsplash.com/photo-1609355109553-3bb6bb4268ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    'https://pixabay.com/get/gc714ddff1c76eda8474a501b9c0c80f466debdd704b42c195528986c1e1b862494b4cd48f6d7907cfd91ce1cd2cad487acc78820910ed2dbe3312224faecdfa6_1920.jpg'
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
