import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Map as MapType } from "@shared/schema";

const MapsSection = () => {
  const { t } = useTranslation();
  const [downloadingMap, setDownloadingMap] = useState<number | null>(null);
  
  // Fetch maps data
  const { data: maps, isLoading, error } = useQuery<MapType[]>({
    queryKey: ['/api/maps'],
  });

  // Mock function for demonstration purposes for the interactive map pins
  const handleMapPinClick = (label: string) => {
    toast({
      title: label,
      description: `You clicked on ${label}`,
      duration: 3000,
    });
  };

  // Simulate downloading a map
  const handleDownloadMap = (id: number, name: string) => {
    setDownloadingMap(id);
    
    // Simulate download delay
    setTimeout(() => {
      toast({
        title: t("maps.downloadComplete"),
        description: `${name} ${t("maps.downloadedSuccess")}`,
        duration: 3000,
      });
      setDownloadingMap(null);
      
      // Save to localStorage to simulate offline availability
      try {
        const offlineMaps = JSON.parse(localStorage.getItem('offlineMaps') || '[]');
        if (!offlineMaps.includes(id)) {
          offlineMaps.push(id);
          localStorage.setItem('offlineMaps', JSON.stringify(offlineMaps));
        }
      } catch (error) {
        console.error('Error saving to localStorage:', error);
      }
    }, 2000);
  };

  // Check if a map is downloaded (offline available)
  const isMapDownloaded = (id: number): boolean => {
    try {
      const offlineMaps = JSON.parse(localStorage.getItem('offlineMaps') || '[]');
      return offlineMaps.includes(id);
    } catch (error) {
      return false;
    }
  };

  // Format file size
  const formatFileSize = (sizeInKB: number): string => {
    if (sizeInKB < 1024) {
      return `${sizeInKB} ${t("maps.mapSizes.kb")}`;
    } else {
      return `${(sizeInKB / 1024).toFixed(1)} ${t("maps.mapSizes.mb")}`;
    }
  };

  return (
    <section id="maps" className="py-6 px-4">
      <div className="container mx-auto">
        <Card className="relative">
          <Badge className="absolute top-2 right-2 bg-neutral text-white">
            {t("maps.availableOffline")}
          </Badge>
          
          <CardContent className="p-4 pt-6">
            {/* Interactive Map Preview */}
            <div className="bg-neutral bg-opacity-10 rounded-lg overflow-hidden relative h-64 md:h-80 mb-4">
              {/* Map Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1535262412227-85541e910204?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80')` }}
              />
              
              {/* Map Pins */}
              <div 
                className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110"
                onClick={() => handleMapPinClick("Victoria Falls - Main entrance")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z" />
                </svg>
                <div className="absolute bg-white rounded shadow-lg p-2 text-sm -ml-20 mt-1 w-40 hidden group-hover:block hover:block">
                  <b>Victoria Falls</b><br />
                  <span>{t("maps.mainEntrance")}</span>
                </div>
              </div>
              
              <div 
                className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110"
                onClick={() => handleMapPinClick("Victoria Falls Hotel")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <div className="absolute bg-white rounded shadow-lg p-2 text-sm -ml-20 mt-1 w-40 hidden group-hover:block hover:block">
                  <b>Victoria Falls Hotel</b><br />
                  <span>{t("maps.fiveStarAccommodation")}</span>
                </div>
              </div>
              
              <div 
                className="absolute bottom-1/3 right-1/3 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110"
                onClick={() => handleMapPinClick("Rainforest Café")}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="absolute bg-white rounded shadow-lg p-2 text-sm -ml-20 mt-1 w-40 hidden group-hover:block hover:block">
                  <b>Rainforest Café</b><br />
                  <span>{t("maps.localCuisine")}</span>
                </div>
              </div>
            </div>
            
            {/* Map controls */}
            <div className="mt-4 flex flex-wrap gap-2">
              <Button 
                className="bg-secondary text-white flex items-center" 
                onClick={() => handleDownloadMap(1, "Victoria Falls Map")}
                disabled={downloadingMap === 1}
              >
                {downloadingMap === 1 ? (
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                )}
                {t("maps.downloadMap")}
              </Button>
              <Button variant="outline" className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                {t("maps.mapLayers")}
              </Button>
            </div>
            
            <div className="mt-4">
              <h3 className="font-medium mb-2">
                {t("maps.availableMaps")}
              </h3>
              
              {isLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-2 border rounded">
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-6 w-6" />
                    </div>
                  ))}
                </div>
              ) : error ? (
                <div className="text-center py-4">
                  <p className="text-gray-500">{t("common.error")}</p>
                  <Button onClick={() => window.location.reload()} className="mt-2">
                    {t("common.retry")}
                  </Button>
                </div>
              ) : maps && maps.length > 0 ? (
                <div className="space-y-2">
                  {maps.map((map) => (
                    <div key={map.id} className="flex items-center justify-between p-2 border rounded">
                      <span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-2 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                        {map.name} <span className="text-xs text-gray-500">({formatFileSize(map.size)})</span>
                      </span>
                      <Button 
                        variant={isMapDownloaded(map.id) ? "secondary" : "ghost"} 
                        size="sm"
                        className="text-secondary"
                        onClick={() => handleDownloadMap(map.id, map.name)}
                        disabled={downloadingMap === map.id}
                      >
                        {downloadingMap === map.id ? (
                          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        ) : isMapDownloaded(map.id) ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-500">{t("maps.noMapsAvailable")}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default MapsSection;
