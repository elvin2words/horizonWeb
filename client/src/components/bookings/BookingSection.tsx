import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Hotel, Activity } from "@shared/schema";
import ImageWithFallback from "@/components/ui/image-with-fallback";

const BookingSection = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<"hotels" | "activities">("hotels");
  const [checkInDate, setCheckInDate] = useState<string>("");
  const [checkOutDate, setCheckOutDate] = useState<string>("");
  const [guests, setGuests] = useState<string>("1");

  useEffect(() => {
    // Set default dates (today and tomorrow)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    setCheckInDate(formatDate(today));
    setCheckOutDate(formatDate(tomorrow));
  }, []);

  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Fetch hotels
  const { data: hotels, isLoading: hotelsLoading } = useQuery<Hotel[]>({
    queryKey: ['/api/hotels'],
  });

  // Fetch activities
  const { data: activities, isLoading: activitiesLoading } = useQuery<Activity[]>({
    queryKey: ['/api/activities'],
  });

  return (
    <section id="bookings" className="py-8 px-4 bg-white rounded-lg shadow-sm">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-neutral">
          {t("bookings.title")}
        </h2>
        <p className="text-gray-600 mb-8">
          {t("bookings.subtitle")}
        </p>
        
        {/* Booking Tabs */}
        <div className="mb-8">
          <div className="flex border-b">
            <button 
              className={`py-2 px-4 font-medium ${activeTab === "hotels" ? "text-primary border-b-2 border-primary" : "text-gray-500"}`}
              onClick={() => setActiveTab("hotels")}
            >
              {t("bookings.hotels")}
            </button>
            <button 
              className={`py-2 px-4 font-medium ${activeTab === "activities" ? "text-primary border-b-2 border-primary" : "text-gray-500"}`}
              onClick={() => setActiveTab("activities")}
            >
              {t("bookings.activities")}
            </button>
          </div>
        </div>
        
        {/* Hotels Tab Content */}
        <div className={activeTab === "hotels" ? "space-y-6" : "hidden"}>
          {/* Hotel Search */}
          <div className="bg-gray-100 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("bookings.search.checkin")}
                </label>
                <Input 
                  type="date" 
                  value={checkInDate} 
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("bookings.search.checkout")}
                </label>
                <Input 
                  type="date" 
                  value={checkOutDate} 
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("bookings.search.guests")}
                </label>
                <Select value={guests} onValueChange={setGuests}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 {t("bookings.search.guests")}</SelectItem>
                    <SelectItem value="2">2 {t("bookings.search.guests")}</SelectItem>
                    <SelectItem value="3">3 {t("bookings.search.guests")}</SelectItem>
                    <SelectItem value="4">4+ {t("bookings.search.guests")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button className="w-full bg-primary text-white">
                  {t("bookings.search.searchBtn")}
                </Button>
              </div>
            </div>
          </div>
          
          {/* Hotel List */}
          {hotelsLoading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <Skeleton className="h-48 w-full md:h-full" />
                    </div>
                    <div className="p-4 md:w-2/3">
                      <Skeleton className="h-6 w-1/2 mb-2" />
                      <Skeleton className="h-4 w-1/3 mb-2" />
                      <Skeleton className="h-4 w-1/4 mb-4" />
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-12" />
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <Skeleton className="h-6 w-24" />
                        </div>
                        <Skeleton className="h-10 w-24" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : hotels && hotels.length > 0 ? (
            <div className="space-y-6">
              {hotels.map((hotel) => (
                <div key={hotel.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <ImageWithFallback
                        src={hotel.imageUrl}
                        fallbackSrc="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80"
                        alt={hotel.name}
                        className="h-48 w-full object-cover md:h-full"
                      />
                    </div>
                    <div className="p-4 md:w-2/3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg mb-1">{hotel.name}</h3>
                          <div className="flex items-center mb-2">
                            <div className="flex text-yellow-400">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <svg 
                                  key={i} 
                                  xmlns="http://www.w3.org/2000/svg" 
                                  className="h-4 w-4" 
                                  fill={i < hotel.rating ? "currentColor" : "none"} 
                                  viewBox="0 0 24 24" 
                                  stroke="currentColor"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-sm text-gray-600 ml-2">{hotel.rating}.0 ({hotel.reviewCount} reviews)</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {hotel.distanceFromFalls} {t("bookings.hotel.distanceFromFalls")}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">${hotel.price}</p>
                          <p className="text-sm text-gray-600">{t("bookings.hotel.perNight")}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {hotel.amenities.map((amenity, index) => (
                          <span key={index} className="text-xs bg-gray-200 py-1 px-2 rounded">{amenity}</span>
                        ))}
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Alipay_logo.svg/1200px-Alipay_logo.svg.png" alt="Alipay" className="h-6 inline-block mr-2" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/WeChat_logo.svg/1200px-WeChat_logo.svg.png" alt="WeChat Pay" className="h-6 inline-block" />
                        </div>
                        <Button className="bg-primary text-white">
                          {t("common.bookNow")}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500">{t("common.error")}</p>
              <Button onClick={() => window.location.reload()} className="mt-4">
                {t("common.retry")}
              </Button>
            </div>
          )}
        </div>
        
        {/* Activities Tab Content */}
        <div className={activeTab === "activities" ? "space-y-6" : "hidden"}>
          {/* Activities List */}
          {activitiesLoading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <Skeleton className="h-48 w-full md:h-full" />
                    </div>
                    <div className="p-4 md:w-2/3">
                      <Skeleton className="h-6 w-1/2 mb-2" />
                      <Skeleton className="h-4 w-1/3 mb-2" />
                      <Skeleton className="h-4 w-1/4 mb-4" />
                      <Skeleton className="h-16 w-full mb-4" />
                      <div className="flex justify-between items-center">
                        <div>
                          <Skeleton className="h-6 w-24" />
                        </div>
                        <Skeleton className="h-10 w-24" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : activities && activities.length > 0 ? (
            <div className="space-y-6">
              {activities.map((activity) => (
                <div key={activity.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <ImageWithFallback
                        src={activity.imageUrl}
                        fallbackSrc="https://pixabay.com/get/gdd3ef765727881108556821a13dfc6cc8c753040fcaf99731402a9e7934ca8479fa2f821a928e6d84d98e641c3c849d0401bd054135f206c5870c447fbfaa788_1280.jpg"
                        alt={activity.name}
                        className="h-48 w-full object-cover md:h-full"
                      />
                    </div>
                    <div className="p-4 md:w-2/3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg mb-1">{activity.name}</h3>
                          <div className="flex items-center mb-2">
                            <div className="flex text-yellow-400">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <svg 
                                  key={i} 
                                  xmlns="http://www.w3.org/2000/svg" 
                                  className="h-4 w-4" 
                                  fill={i < activity.rating ? "currentColor" : "none"} 
                                  viewBox="0 0 24 24" 
                                  stroke="currentColor"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-sm text-gray-600 ml-2">{activity.rating}.0 ({activity.reviewCount} reviews)</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {activity.duration}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">${activity.price}</p>
                          <p className="text-sm text-gray-600">{t("bookings.activity.perPerson")}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        {activity.description}
                      </p>
                      <div className="flex justify-between items-center">
                        <div>
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Alipay_logo.svg/1200px-Alipay_logo.svg.png" alt="Alipay" className="h-6 inline-block mr-2" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/WeChat_logo.svg/1200px-WeChat_logo.svg.png" alt="WeChat Pay" className="h-6 inline-block" />
                        </div>
                        <Button className="bg-primary text-white">
                          {t("common.bookNow")}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500">{t("common.error")}</p>
              <Button onClick={() => window.location.reload()} className="mt-4">
                {t("common.retry")}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
