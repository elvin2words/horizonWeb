import { useTranslation } from "@/lib/i18n";
import { Link } from "wouter";

const HeroSection = () => {
  const { t } = useTranslation();
  
  return (
    <section className="relative h-[60vh] md:h-[70vh] bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1609355109553-3bb6bb4268ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80')` }}>
      <div className="absolute inset-0 bg-neutral bg-opacity-40"></div>
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {t("home.hero.title")}
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          {t("home.hero.subtitle")}
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Link href="/bookings">
            <a className="bg-primary hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full transition">
              {t("common.bookNow")}
            </a>
          </Link>
          <Link href="/maps">
            <a className="bg-secondary hover:bg-opacity-90 text-white font-bold py-3 px-8 rounded-full transition">
              {t("common.exploreMaps")}
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
