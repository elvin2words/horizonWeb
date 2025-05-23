import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";
import { Link, useLocation } from "wouter";

export const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const handleOnlineStatus = () => {
      setIsOffline(!navigator.onLine);
    };

    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);
    
    // Initial check
    handleOnlineStatus();

    return () => {
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleLanguage = (newLanguage: "en" | "zh") => {
    setLanguage(newLanguage);
  };

  // Close mobile menu when navigating to a new page
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-50">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <img 
                src="/8FBA6A37-E5A1-4160-9099-9930B00AED5C.png" 
                alt="Horizon Logo" 
                className="h-10 w-10 object-cover mr-2"
                onError={(e) => {
                  console.error('Logo load error:', e);
                  e.currentTarget.src = 'generated-icon.png';
                }}
              />
              <span className="font-bold text-xl text-neutral">
                {t("common.appName")}
              </span>
            </div>
          </Link>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="bg-gray-200 rounded-full p-1 flex text-sm">
            <button 
              className={`px-3 py-1 rounded-full ${language === "en" ? "bg-secondary text-white" : ""}`} 
              onClick={() => toggleLanguage("en")}
            >
              EN
            </button>
            <button 
              className={`px-3 py-1 rounded-full ${language === "zh" ? "bg-secondary text-white" : ""}`} 
              onClick={() => toggleLanguage("zh")}
            >
              中文
            </button>
          </div>
          <button 
            className="text-neutral" 
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div className={`bg-white shadow-lg absolute w-full ${mobileMenuOpen ? "block" : "hidden"}`}>
        <div className="container mx-auto px-4 py-3">
          <ul className="space-y-3">
            <li className="py-2 border-b">
              <Link href="/">
                <div className="block cursor-pointer">
                  {t("common.explore")}
                </div>
              </Link>
            </li>
            <li className="py-2 border-b">
              <Link href="/bookings">
                <div className="block cursor-pointer">
                  {t("common.bookings")}
                </div>
              </Link>
            </li>
            <li className="py-2 border-b">
              <Link href="/maps">
                <div className="block cursor-pointer">
                  {t("common.maps")}
                </div>
              </Link>
            </li>
            <li className="py-2 border-b">
              <Link href="/itinerary">
                <div className="block cursor-pointer">
                  {t("common.itinerary")}
                </div>
              </Link>
            </li>
            <li className="py-2">
              <Link href="/safety">
                <div className="block cursor-pointer">
                  {t("common.safety")}
                </div>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Offline notification */}
      {isOffline && (
        <div className="bg-yellow-500 text-white text-sm py-1 text-center">
          {t("offline.status")}
        </div>
      )}
    </header>
  );
};
