import { useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import ItineraryPlanner from "@/components/itinerary/ItineraryPlanner";

const Itinerary = () => {
  const { t } = useTranslation();

  // Set proper page title
  useEffect(() => {
    document.title = `${t("common.itinerary")} - ${t("common.appName")}`;
  }, [t]);

  return (
    <div className="container mx-auto px-4">
      <div className="py-8">
        <h1 className="text-3xl font-bold text-neutral mb-4">{t("itinerary.title")}</h1>
        <p className="text-gray-600 mb-8">{t("itinerary.subtitle")}</p>
        <ItineraryPlanner />
      </div>
    </div>
  );
};

export default Itinerary;
