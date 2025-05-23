import { useState } from "react";
import { useTranslation } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { SafetyInfo } from "@shared/schema";
import { toast } from "@/hooks/use-toast";

const SafetySection = () => {
  const { t } = useTranslation();
  const [downloadingSafetyGuide, setDownloadingSafetyGuide] = useState(false);
  
  // Fetch safety information
  const { data: safetyTips, isLoading: tipsLoading } = useQuery<SafetyInfo[]>({ 
    queryKey: ['/api/safety-info', { category: 'tips' }],
    queryFn: async ({ queryKey }) => {
      const response = await fetch(`/api/safety-info?category=tips`);
      if (!response.ok) throw new Error('Failed to fetch safety tips');
      return response.json();
    }
  });
  
  const { data: emergencyInfo, isLoading: emergencyLoading } = useQuery<SafetyInfo[]>({ 
    queryKey: ['/api/safety-info', { category: 'emergency' }],
    queryFn: async ({ queryKey }) => {
      const response = await fetch(`/api/safety-info?category=emergency`);
      if (!response.ok) throw new Error('Failed to fetch emergency info');
      return response.json();
    }
  });
  
  const { data: medicalInfo, isLoading: medicalLoading } = useQuery<SafetyInfo[]>({ 
    queryKey: ['/api/safety-info', { category: 'medical' }],
    queryFn: async ({ queryKey }) => {
      const response = await fetch(`/api/safety-info?category=medical`);
      if (!response.ok) throw new Error('Failed to fetch medical info');
      return response.json();
    }
  });

  // Handle downloading safety guide
  const handleDownloadSafetyGuide = () => {
    setDownloadingSafetyGuide(true);
    
    // Simulate download delay
    setTimeout(() => {
      toast({
        title: t("safety.downloadComplete"),
        description: t("safety.safetyGuideDownloaded"),
      });
      setDownloadingSafetyGuide(false);
      
      // Save to localStorage to simulate offline availability
      try {
        localStorage.setItem('safetyGuideDownloaded', 'true');
      } catch (error) {
        console.error('Error saving to localStorage:', error);
      }
    }, 2000);
  };

  // Check if safety guide is already downloaded
  const isSafetyGuideDownloaded = (): boolean => {
    try {
      return localStorage.getItem('safetyGuideDownloaded') === 'true';
    } catch (error) {
      return false;
    }
  };

  return (
    <section id="safety" className="py-6 px-4">
      <div className="container mx-auto">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-red-800 font-medium">
                {t("safety.emergencyContacts")}
              </h3>
              {emergencyLoading ? (
                <div className="mt-2 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : emergencyInfo && emergencyInfo.length > 0 ? (
                <div className="mt-2 text-red-700 space-y-1">
                  {emergencyInfo[0].content.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              ) : (
                <div className="mt-2 text-red-700">
                  <p><strong>{t("safety.police")}:</strong> 999 / +263-83-2842121</p>
                  <p><strong>{t("safety.ambulance")}:</strong> 994 / +263-83-2842532</p>
                  <p><strong>{t("safety.chineseEmbassy")}:</strong> +263-242-746197</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Safety Tips */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                {t("safety.safetyTips")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {tipsLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex">
                      <Skeleton className="h-5 w-5 mt-1 mr-2" />
                      <Skeleton className="h-5 w-full" />
                    </div>
                  ))}
                </div>
              ) : safetyTips && safetyTips.length > 0 ? (
                <ul className="space-y-3">
                  {safetyTips.map((tip) => (
                    <li key={tip.id} className="flex">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mt-1 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{tip.content}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-500">{t("common.error")}</p>
                  <Button onClick={() => window.location.reload()} className="mt-2" size="sm">
                    {t("common.retry")}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Medical Facilities */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                {t("safety.medicalFacilities")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {medicalLoading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="space-y-1">
                      <Skeleton className="h-5 w-1/2" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))}
                </div>
              ) : medicalInfo && medicalInfo.length > 0 ? (
                <div className="space-y-4">
                  {medicalInfo.map((facility) => (
                    <div key={facility.id}>
                      <h4 className="font-medium">{facility.title}</h4>
                      {facility.content.split('\n').map((line, index) => (
                        <p key={index} className="text-sm text-gray-600">{line}</p>
                      ))}
                    </div>
                  ))}
                  <div className="mt-4 pt-4 border-t">
                    <h4 className="font-medium mb-2">
                      {t("safety.emergencyPhrases")}
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>{t("safety.phrases.needMedicalHelp")}</span>
                        <span className="text-gray-600">{t("safety.phrases.needMedicalHelp")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t("safety.phrases.callAmbulance")}</span>
                        <span className="text-gray-600">{t("safety.phrases.callAmbulance")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t("safety.phrases.needDoctor")}</span>
                        <span className="text-gray-600">{t("safety.phrases.needDoctor")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-500">{t("common.error")}</p>
                  <Button onClick={() => window.location.reload()} className="mt-2" size="sm">
                    {t("common.retry")}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        
        <Button 
          className="bg-secondary text-white flex items-center mx-auto"
          onClick={handleDownloadSafetyGuide}
          disabled={downloadingSafetyGuide || isSafetyGuideDownloaded()}
        >
          {downloadingSafetyGuide ? (
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : isSafetyGuideDownloaded() ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          )}
          {isSafetyGuideDownloaded() 
            ? t("safety.downloadedSafetyGuide") 
            : t("safety.downloadSafetyGuide")}
        </Button>
      </div>
    </section>
  );
};

export default SafetySection;
