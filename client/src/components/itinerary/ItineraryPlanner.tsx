import { useState, useEffect } from "react";
import { useTranslation } from "@/lib/i18n";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { Activity, Itinerary } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

const ItineraryPlanner = () => {
  const { t } = useTranslation();
  const [selectedActivities, setSelectedActivities] = useState<number[]>([]);
  const [itineraryName, setItineraryName] = useState("My Victoria Falls Trip");
  const [itineraryDate, setItineraryDate] = useState<string>("");
  const [savingOffline, setSavingOffline] = useState(false);
  const userId = 1; // For demonstration, using a fixed user ID
  
  useEffect(() => {
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const formatDate = (date: Date): string => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    setItineraryDate(formatDate(tomorrow));
  }, []);

  // Fetch activities for selection
  const { data: activities, isLoading: activitiesLoading } = useQuery<Activity[]>({ 
    queryKey: ['/api/activities'],
  });

  // Fetch user's itineraries
  const { data: itineraries, isLoading: itinerariesLoading } = useQuery<Itinerary[]>({ 
    queryKey: ['/api/itineraries', { userId }],
    queryFn: async ({ queryKey }) => {
      const response = await fetch(`/api/itineraries?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch itineraries');
      return response.json();
    }
  });

  // Generate itinerary mutation
  const createItinerary = useMutation({
    mutationFn: async () => {
      if (selectedActivities.length === 0) {
        toast({
          title: t("itinerary.selectActivitiesFirst"),
          description: t("itinerary.pleaseSelectAtLeastOne"),
          variant: "destructive",
        });
        return null;
      }
      
      const response = await apiRequest('POST', '/api/itineraries', {
        userId,
        name: itineraryName,
        date: new Date(itineraryDate).toISOString().split('T')[0],
        activities: selectedActivities,
      });
      
      return response.json();
    },
    onSuccess: (data) => {
      if (data) {
        toast({
          title: t("itinerary.itineraryCreated"),
          description: t("itinerary.yourItineraryHasBeenCreated"),
        });
        
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: ['/api/itineraries', { userId }] });
      }
    },
    onError: (error) => {
      toast({
        title: t("common.error"),
        description: String(error),
        variant: "destructive",
      });
    }
  });

  // Handle activity selection
  const toggleActivity = (activityId: number) => {
    setSelectedActivities(prev => 
      prev.includes(activityId)
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  // Save itinerary offline
  const saveItineraryOffline = () => {
    if (!itineraries || itineraries.length === 0) {
      toast({
        title: t("itinerary.noItineraryToSave"),
        description: t("itinerary.generateItineraryFirst"),
        variant: "destructive",
      });
      return;
    }
    
    setSavingOffline(true);
    
    // Simulate saving delay
    setTimeout(() => {
      try {
        const latestItinerary = itineraries[0]; // Get the latest one
        localStorage.setItem('offlineItinerary', JSON.stringify(latestItinerary));
        
        toast({
          title: t("itinerary.savedOffline"),
          description: t("itinerary.itinerarySavedForOfflineAccess"),
        });
      } catch (error) {
        toast({
          title: t("common.error"),
          description: String(error),
          variant: "destructive",
        });
      }
      
      setSavingOffline(false);
    }, 1000);
  };

  return (
    <section id="itinerary" className="py-6 px-4">
      <div className="container mx-auto">
        <Card>
          <CardContent className="p-5">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Activity Selection */}
              <div className="md:w-1/2">
                <h3 className="font-bold text-lg mb-4">
                  {t("itinerary.selectActivities")}
                </h3>
                
                {activitiesLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center p-3 border rounded">
                        <Skeleton className="h-4 w-4 mr-3" />
                        <div className="flex-grow">
                          <Skeleton className="h-5 w-3/4 mb-1" />
                          <Skeleton className="h-4 w-1/4" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : activities && activities.length > 0 ? (
                  <div className="space-y-3">
                    {activities.map((activity) => (
                      <div 
                        key={activity.id} 
                        className="flex items-center p-3 border rounded hover:bg-gray-50 cursor-pointer"
                        onClick={() => toggleActivity(activity.id)}
                      >
                        <Checkbox 
                          id={`activity-${activity.id}`} 
                          checked={selectedActivities.includes(activity.id)}
                          onCheckedChange={() => toggleActivity(activity.id)}
                          className="mr-3"
                        />
                        <label htmlFor={`activity-${activity.id}`} className="flex-grow cursor-pointer">
                          <p className="font-medium">
                            {activity.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {t("itinerary.duration")}: {activity.duration}
                          </p>
                        </label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-gray-500">{t("common.error")}</p>
                    <Button onClick={() => window.location.reload()} className="mt-2">
                      {t("common.retry")}
                    </Button>
                  </div>
                )}
                
                <Button 
                  className="mt-4 bg-secondary text-white w-full"
                  onClick={() => createItinerary.mutate()}
                  disabled={createItinerary.isPending}
                >
                  {createItinerary.isPending ? (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : null}
                  {t("itinerary.generateItinerary")}
                </Button>
              </div>
              
              {/* Itinerary Preview */}
              <div className="md:w-1/2">
                <h3 className="font-bold text-lg mb-4">
                  {t("itinerary.yourItinerary")}
                </h3>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  {itinerariesLoading ? (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-6 w-1/4 rounded-full" />
                      </div>
                      
                      <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex">
                            <div className="flex-shrink-0 w-16 text-center">
                              <Skeleton className="h-5 w-12 mx-auto" />
                            </div>
                            <div className="flex-grow border-l-2 border-gray-300 pl-4 pb-6 relative">
                              <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7px] top-1"></div>
                              <Skeleton className="h-5 w-1/2 mb-1" />
                              <Skeleton className="h-4 w-2/3" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : itineraries && itineraries.length > 0 ? (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-medium">
                          {t("itinerary.day")} 1: {new Date(itineraries[0].date).toLocaleDateString()}
                        </h4>
                        <Badge className="bg-secondary text-white">
                          {new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(new Date(itineraries[0].date))}
                        </Badge>
                      </div>
                      
                      <div className="space-y-4">
                        {itineraries[0].activities.map((activityId, index) => {
                          const activity = activities?.find(a => a.id === activityId);
                          if (!activity) return null;
                          
                          // Calculate time based on index (just for presentation)
                          const baseHour = 9 + (index * 3);
                          const timeStr = `${baseHour.toString().padStart(2, '0')}:00`;
                          
                          return (
                            <div key={activityId} className="flex">
                              <div className="flex-shrink-0 w-16 text-center">
                                <span className="font-medium">{timeStr}</span>
                              </div>
                              <div className="flex-grow border-l-2 border-gray-300 pl-4 pb-6 relative">
                                <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7px] top-1"></div>
                                <h5 className="font-medium">
                                  {activity.name}
                                </h5>
                                <p className="text-sm text-gray-600">
                                  {activity.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                        
                        {/* Add lunch break if there are activities */}
                        {itineraries[0].activities.length > 0 && (
                          <div className="flex">
                            <div className="flex-shrink-0 w-16 text-center">
                              <span className="font-medium">13:00</span>
                            </div>
                            <div className="flex-grow border-l-2 border-gray-300 pl-4 relative">
                              <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7px] top-1"></div>
                              <h5 className="font-medium">
                                {t("itinerary.lunchBreak")}
                              </h5>
                              <p className="text-sm text-gray-600">
                                {t("itinerary.rainforestCafe")}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-gray-500">{t("itinerary.noItineraryYet")}</p>
                      <p className="text-sm text-gray-400 mt-1">{t("itinerary.selectActivitiesAndGenerate")}</p>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button 
                    className="flex items-center bg-primary text-white"
                    onClick={saveItineraryOffline}
                    disabled={savingOffline || !itineraries || itineraries.length === 0}
                  >
                    {savingOffline ? (
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    )}
                    {t("itinerary.saveOffline")}
                  </Button>
                  <Button 
                    className="flex items-center bg-white border border-gray-300"
                    disabled={!itineraries || itineraries.length === 0}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    {t("common.share")}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ItineraryPlanner;
