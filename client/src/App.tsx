import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Bookings from "@/pages/bookings";
import Maps from "@/pages/maps";
import Safety from "@/pages/safety";
import Itinerary from "@/pages/itinerary";
import PartnerDashboard from "@/pages/partner-dashboard";
import Flights from "@/pages/flights";
import Suggestions from "@/pages/suggestions";
import { useEffect } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/bookings" component={Bookings} />
      <Route path="/flights" component={Flights} />
      <Route path="/maps" component={Maps} />
      <Route path="/safety" component={Safety} />
      <Route path="/itinerary" component={Itinerary} />
      <Route path="/suggestions" component={Suggestions} />
      <Route path="/partner" component={PartnerDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Check if the app is online/offline
  useEffect(() => {
    const handleOnlineStatus = () => {
      if (navigator.onLine) {
        document.documentElement.classList.remove('offline');
      } else {
        document.documentElement.classList.add('offline');
      }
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

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Header />
        <main className="pt-16 pb-24">
          <Router />
        </main>
        <Footer />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
