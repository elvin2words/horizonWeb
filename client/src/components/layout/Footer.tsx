import { useLanguage } from "@/lib/i18n";
import { Link } from "wouter";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-neutral text-white py-10 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">{t("common.appName")}</h3>
            <p className="text-gray-300 text-sm">
              {t("footer.description")}
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link href="/">
                  <a className="hover:text-white">
                    {t("common.explore")}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/bookings">
                  <a className="hover:text-white">
                    {t("common.bookings")}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/maps">
                  <a className="hover:text-white">
                    {t("common.maps")}
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/safety">
                  <a className="hover:text-white">
                    {t("common.safety")}
                  </a>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">
              {t("footer.partners")}
            </h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="#" className="hover:text-white">Victoria Falls Hotel</a></li>
              <li><a href="#" className="hover:text-white">Zambezi River Lodge</a></li>
              <li><a href="#" className="hover:text-white">Shearwater Adventures</a></li>
              <li><a href="#" className="hover:text-white">Wild Horizons</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                support@horizonapp.com
              </li>
              <li className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +263-83-2842888
              </li>
              <li className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
                HorizonTravel
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            {t("footer.copyright")}
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.065 10.065 0 01-3.127 1.195 4.951 4.951 0 00-8.418 4.511A14.037 14.037 0 011.68 3.143a4.953 4.953 0 001.525 6.574 4.905 4.905 0 01-2.23-.616v.061a4.95 4.95 0 003.94 4.845 4.955 4.955 0 01-2.224.085 4.953 4.953 0 004.6 3.437 9.907 9.907 0 01-6.102 2.105c-.39 0-.78-.023-1.17-.067a13.998 13.998 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.156 3.207c-1.863.747-3.443 1.97-4.458 3.918 0 0-1.645 3.918.116 4.941 1.762 1.023 3.576-.583 4.754-2.131.606-.747.874-1.67 1.027-2.592.152-.923-.152-1.84-.757-2.416-.605-.575-1.493-.922-2.417-.922 0 0 .876-1.023 1.762-.923.885.1 1.876.747 2.417 1.494.542.748 1.048 1.67 1.237 2.592.19.922-.263 1.97-.921 2.591-.659.624-1.538.923-2.417.923 0 0 1.57.583 2.922.23 1.351-.352 2.76-1.145 3.58-2.342.82-1.198 1.036-2.67.857-4.164-.18-1.494-.767-2.991-1.81-4.087-1.045-1.096-2.482-1.793-4.023-1.97-1.541-.176-3.19.176-4.6.872-1.41.698-2.614 1.794-3.406 3.112l-.001-.001c-.79 1.319-1.177 2.815-1.195 4.385-.017 1.57.352 3.215 1.123 4.534.77 1.319 1.898 2.416 3.288 3.112 1.39.7 2.936.93 4.457.7 1.52-.225 3.01-.926 4.109-1.925.198-.174.38-.365.548-.57M9.09 4.67c.462 0 .837.374.837.835 0 .462-.375.836-.837.836-.461 0-.836-.374-.836-.836 0-.46.375-.835.836-.835z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 22.1c-.3 0-.5 0-.8-.1h1.7c-.3.1-.6.1-.9.1zm8.3-8.3l-.6-.9.6.9zM4.9 17.8c-.1-.2-.3-.4-.4-.6.2.2.3.4.4.6zm15.7-4.6c0-.1-.1-.3-.2-.4l.2.4zM7.6 21.2c-.2-.1-.5-.3-.7-.5.2.2.5.3.7.5zM21 16.9c0-.1-.1-.2-.1-.3.1.1.1.2.1.3zm.3-1.8v.1c0-.1-.1-.1-.1-.2 0 0 .1 0 .1.1zM20 13.4zM7.4 3.8c.2-.1.4-.2.6-.4-.2.1-.4.3-.6.4zM6.5 4.4zM5.7 5.1c-.1.1-.3.2-.4.4.1-.2.2-.3.4-.4zM5 6c-.1.1-.2.3-.3.4.1-.2.2-.3.3-.4zm-.9 1.6c0 .1-.1.3-.1.4 0-.1.1-.3.1-.4zM4 8zM3.7 9.3v.2-.2zm-.1.9c0 .2 0 .5.1.7-.1-.2-.1-.5-.1-.7.1 0 .1 0 0 0zM4 12c0 .1.1.3.1.4 0-.1-.1-.3-.1-.4zm.4 1.3c.1.2.1.3.2.5-.1-.2-.1-.3-.2-.5zm.9 1.7c.1.1.2.3.3.4 0-.1-.2-.3-.3-.4zm1.2 1.4c.1.1.3.2.4.3-.2-.1-.3-.2-.4-.3zm1.5 1.1c.2.1.3.2.5.2-.2 0-.3-.2-.5-.2zm2.1.8h.3c-.1 0-.2 0-.3-.1.1 0 0 .1 0 .1zm10.3-7.3zM9.5 3.2c.4-.1.8-.1 1.2-.2-.4.1-.8.1-1.2.2zm-1.9.7c.3-.1.5-.2.8-.3-.3.1-.5.2-.8.3zm9.8 12.3c1.8-1.9 2.9-4.4 2.9-7.2 0-5.8-4.7-10.5-10.5-10.5-1.9 0-3.7.5-5.3 1.4 2-1.1 4.3-1.8 6.7-1.8 6.9 0 12.8 5.1 13.8 11.8v-.4c0 .1 0 .2-.1.3-1.4 4-4.3 6.9-7.5 6.4zM21 13.4v-.1.1zm-.4-1.7c-.1-.1-.1-.2-.2-.3l.2.3zM11.5 1c.2 0 .4 0 .6-.1 1.8 0 3.5.5 5 1.3-.2-.1-.4-.2-.5-.2-1.1-.6-2.3-1-3.6-1.1-.5 0-1 0-1.5.1zM8.6 2c.5-.2 1-.3 1.5-.5-.5.2-1 .3-1.5.5zm-2.5 1.2c.3-.2.7-.4 1-.5-.3.1-.7.3-1 .5zm-1.3.8c.1-.1.3-.2.4-.2-.1.1-.3.1-.4.2zm-.8.6c.2-.1.3-.2.5-.3-.2.1-.3.2-.5.3zm-1.6 1.7c.1-.1.1-.2.2-.3-.1.1-.1.2-.2.3zm-.6.9c.1-.1.2-.3.3-.4-.1.1-.2.3-.3.4zm-.5 1.2c0-.1.1-.2.1-.3 0 .1-.1.2-.1.3zm-.2.9c0-.1.1-.2.1-.4 0 .2-.1.3-.1.4zm0 .9v-.2c0 .1 0 .1-.1.2h.1z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
