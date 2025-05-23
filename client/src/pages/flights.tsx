import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'wouter';
import { useLanguage } from '@/lib/i18n';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Flight } from '@shared/schema';
import { Plane, Calendar, Users, ArrowRight, Search } from 'lucide-react';
import { queryClient, apiRequest } from '@/lib/queryClient';

// Define the search form schema
const searchSchema = z.object({
  origin: z.string().min(1, {
    message: "Origin is required",
  }),
  destination: z.string().min(1, {
    message: "Destination is required",
  }),
  departureDate: z.string().min(1, {
    message: "Departure date is required",
  }),
  class: z.string().optional(),
  passengers: z.string().transform(val => parseInt(val, 10)).default("1"),
});

// Define the booking form schema
const bookingSchema = z.object({
  userId: z.number(),
  itemId: z.number(),
  itemType: z.literal('flight'),
  startDate: z.string(),
  guests: z.number().min(1),
  totalPrice: z.number(),
});

type SearchFormValues = z.infer<typeof searchSchema>;
type BookingFormValues = z.infer<typeof bookingSchema>;

export default function FlightsPage() {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useState<SearchFormValues | null>(null);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  
  // Define the form for flight search
  const searchForm = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      origin: '',
      destination: '',
      departureDate: new Date().toISOString().split('T')[0],
      class: 'economy',
      passengers: '1',
    },
  });

  // Define the form for flight booking
  const bookingForm = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      userId: 1, // Default user ID
      itemId: 0,
      itemType: 'flight',
      startDate: '',
      guests: 1,
      totalPrice: 0,
    },
  });

  // Query to fetch all flights or search results
  const { data: flights, isLoading } = useQuery({
    queryKey: searchParams 
      ? ['/api/flights', 'search', searchParams.origin, searchParams.destination, searchParams.departureDate]
      : ['/api/flights'],
    queryFn: async () => {
      if (searchParams) {
        const queryString = new URLSearchParams({
          search: 'true',
          origin: searchParams.origin,
          destination: searchParams.destination,
          departureDate: searchParams.departureDate,
        }).toString();
        
        const response = await fetch(`/api/flights?${queryString}`);
        if (!response.ok) throw new Error('Failed to fetch flights');
        return response.json() as Promise<Flight[]>;
      } else {
        const response = await fetch('/api/flights');
        if (!response.ok) throw new Error('Failed to fetch flights');
        return response.json() as Promise<Flight[]>;
      }
    },
  });

  // Handle flight search form submission
  const onSearchSubmit = (data: SearchFormValues) => {
    setSearchParams(data);
    setSelectedFlight(null);
  };

  // Handle flight selection
  const handleSelectFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    
    // Update booking form values
    bookingForm.setValue('itemId', flight.id);
    bookingForm.setValue('startDate', searchParams?.departureDate || new Date().toISOString().split('T')[0]);
    bookingForm.setValue('guests', parseInt(searchParams?.passengers || '1', 10));
    bookingForm.setValue('totalPrice', flight.price * parseInt(searchParams?.passengers || '1', 10));
  };

  // Handle booking form submission
  const onBookingSubmit = async (data: BookingFormValues) => {
    try {
      const response = await apiRequest('/api/bookings', 'POST', data);
      
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      
      // Reset forms and state
      setSelectedFlight(null);
      setSearchParams(null);
      searchForm.reset();
      
      // Redirect to bookings page
      window.location.href = '/bookings';
    } catch (error) {
      console.error('Error booking flight:', error);
    }
  };

  // Function to format flight time
  const formatFlightTime = (flight: Flight) => {
    // Format the flight time based on departure and arrival time
    return `${flight.departureTime} - ${flight.arrivalTime}`;
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">{t('Flight Bookings')}</h1>
      
      <Tabs defaultValue="search" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="search">{t('Search Flights')}</TabsTrigger>
          <TabsTrigger value="bookings" disabled={!selectedFlight}>{t('Complete Booking')}</TabsTrigger>
        </TabsList>
        
        {/* Search Tab */}
        <TabsContent value="search">
          <Card>
            <CardHeader>
              <CardTitle>{t('Find Your Flight')}</CardTitle>
              <CardDescription>{t('Search for flights to Victoria Falls and surrounding areas')}</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...searchForm}>
                <form onSubmit={searchForm.handleSubmit(onSearchSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={searchForm.control}
                      name="origin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('Origin')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('Enter city or airport')} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={searchForm.control}
                      name="destination"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('Destination')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('Enter city or airport')} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={searchForm.control}
                      name="departureDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('Departure Date')}</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={searchForm.control}
                      name="class"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('Class')}</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder={t('Select class')} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="economy">{t('Economy')}</SelectItem>
                              <SelectItem value="business">{t('Business')}</SelectItem>
                              <SelectItem value="first">{t('First Class')}</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={searchForm.control}
                      name="passengers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('Passengers')}</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder={t('Select number of passengers')} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {[1, 2, 3, 4, 5, 6].map(num => (
                                <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    <Search className="mr-2 h-4 w-4" />
                    {t('Search Flights')}
                  </Button>
                </form>
              </Form>
              
              {/* Search Results */}
              {searchParams && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">
                    {t('Flight Results')} - {searchParams.origin} {t('to')} {searchParams.destination}
                  </h3>
                  
                  {isLoading ? (
                    <div className="text-center py-8">{t('Loading flights...')}</div>
                  ) : flights && flights.length > 0 ? (
                    <div className="space-y-4">
                      {flights.map(flight => (
                        <Card 
                          key={flight.id} 
                          className={`cursor-pointer hover:border-primary transition-colors ${
                            selectedFlight?.id === flight.id ? 'border-2 border-primary' : ''
                          }`}
                          onClick={() => handleSelectFlight(flight)}
                        >
                          <CardContent className="p-4">
                            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
                              {/* Airline logo and info */}
                              <div className="flex items-center mb-4 md:mb-0">
                                <img 
                                  src="/images/airline-cathay-pacific.svg" 
                                  alt={language === 'zh' ? flight.airlineChinese : flight.airline} 
                                  className="w-12 h-12 mr-4 rounded"
                                />
                                <div>
                                  <div className="font-semibold">
                                    {language === 'zh' ? flight.airlineChinese : flight.airline}
                                  </div>
                                  <div className="text-sm text-muted-foreground">{flight.flightNumber}</div>
                                </div>
                              </div>
                              
                              {/* Flight details */}
                              <div className="flex flex-1 items-center justify-around mb-4 md:mb-0">
                                <div className="text-center">
                                  <div className="font-semibold">{flight.departureTime}</div>
                                  <div className="text-sm">
                                    {language === 'zh' ? flight.originChinese : flight.origin}
                                  </div>
                                </div>
                                
                                <div className="flex flex-col items-center mx-4">
                                  <div className="text-xs text-muted-foreground">
                                    {formatFlightTime(flight)}
                                  </div>
                                  <div className="relative w-32">
                                    <div className="border-t border-dashed my-2"></div>
                                    <ArrowRight className="absolute top-0 right-0 w-4 h-4 -mt-1.5" />
                                  </div>
                                  <div className="text-xs">
                                    {flight.class}
                                  </div>
                                </div>
                                
                                <div className="text-center">
                                  <div className="font-semibold">{flight.arrivalTime}</div>
                                  <div className="text-sm">
                                    {language === 'zh' ? flight.destinationChinese : flight.destination}
                                  </div>
                                </div>
                              </div>
                              
                              {/* Price */}
                              <div className="text-right">
                                <div className="text-lg font-bold">
                                  ${flight.price.toFixed(2)} USD
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {t('per person')}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      {t('No flights found for your search criteria')}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" asChild>
                <Link href="/"><span>{t('Back to Home')}</span></Link>
              </Button>
              <Button 
                disabled={!selectedFlight}
                onClick={() => {
                 const element = document.querySelector('[data-value="bookings"]');
                 if (element instanceof HTMLElement) {
                   element.click();
                 }
               }}
              >
                {t('Continue to Booking')}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Booking Tab */}
        <TabsContent value="bookings">
          {selectedFlight && (
            <Card>
              <CardHeader>
                <CardTitle>{t('Complete Your Booking')}</CardTitle>
                <CardDescription>
                  {t('Review your flight details and confirm your booking')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Flight Summary */}
                  <div className="bg-muted p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">{t('Flight Summary')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">{t('Airline')}</div>
                        <div>{language === 'zh' ? selectedFlight.airlineChinese : selectedFlight.airline}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{t('Flight Number')}</div>
                        <div>{selectedFlight.flightNumber}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{t('From')}</div>
                        <div>{language === 'zh' ? selectedFlight.originChinese : selectedFlight.origin}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{t('To')}</div>
                        <div>{language === 'zh' ? selectedFlight.destinationChinese : selectedFlight.destination}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{t('Departure')}</div>
                        <div>{selectedFlight.departureTime} - {searchParams?.departureDate}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{t('Arrival')}</div>
                        <div>{selectedFlight.arrivalTime} - {searchParams?.departureDate}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{t('Class')}</div>
                        <div>{selectedFlight.class}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{t('Passengers')}</div>
                        <div>{searchParams?.passengers || 1}</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Price Summary */}
                  <div className="bg-muted p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">{t('Price Summary')}</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>{t('Base Fare')} x {searchParams?.passengers || 1}</span>
                        <span>${selectedFlight.price.toFixed(2)} USD</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t('Taxes & Fees')}</span>
                        <span>${(selectedFlight.price * 0.1).toFixed(2)} USD</span>
                      </div>
                      <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                        <span>{t('Total')}</span>
                        <span>
                          ${((selectedFlight.price + selectedFlight.price * 0.1) * 
                            parseInt(searchParams?.passengers || '1', 10)).toFixed(2)} USD
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Booking Form */}
                  <Form {...bookingForm}>
                    <form onSubmit={bookingForm.handleSubmit(onBookingSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={bookingForm.control}
                          name="userId"
                          render={({ field }) => (
                            <FormItem className="hidden">
                              <FormControl>
                                <Input type="hidden" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={bookingForm.control}
                          name="itemId"
                          render={({ field }) => (
                            <FormItem className="hidden">
                              <FormControl>
                                <Input type="hidden" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={bookingForm.control}
                          name="itemType"
                          render={({ field }) => (
                            <FormItem className="hidden">
                              <FormControl>
                                <Input type="hidden" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={bookingForm.control}
                          name="startDate"
                          render={({ field }) => (
                            <FormItem className="hidden">
                              <FormControl>
                                <Input type="hidden" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={bookingForm.control}
                          name="guests"
                          render={({ field }) => (
                            <FormItem className="hidden">
                              <FormControl>
                                <Input type="hidden" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={bookingForm.control}
                          name="totalPrice"
                          render={({ field }) => (
                            <FormItem className="hidden">
                              <FormControl>
                                <Input type="hidden" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <Button type="submit" className="w-full">
                        {t('Confirm Booking')}
                      </Button>
                    </form>
                  </Form>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => {
                  const element = document.querySelector('[data-value="search"]');
                  if (element instanceof HTMLElement) {
                    element.click();
                  }
                }}>
                  {t('Back to Search')}
                </Button>
              </CardFooter>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}