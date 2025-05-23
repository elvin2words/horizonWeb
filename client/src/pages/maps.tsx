import { useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import MapsSection from "@/components/maps/MapsSection";

const Maps = () => {
  const { t } = useTranslation();

  // Set proper page title
  useEffect(() => {
    document.title = `${t("common.maps")} - ${t("common.appName")}`;
  }, [t]);

  return (
    <div className="container mx-auto px-4">
      <div className="py-8">
        <h1 className="text-3xl font-bold text-neutral mb-4">{t("maps.title")}</h1>
        <p className="text-gray-600 mb-8">{t("maps.subtitle")}</p>
        <MapsSection />
      </div>
    </div>
  );
};

export default Maps;
