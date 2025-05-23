import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertHotelSchema, 
  insertActivitySchema, 
  insertFlightSchema,
  insertBookingSchema,
  insertItinerarySchema,
  insertSuggestionSchema
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes
  const apiRouter = app.route('/api');

  // User routes
  app.post('/api/users', async (req: Request, res: Response) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Invalid user data', errors: error.errors });
      } else {
        res.status(500).json({ message: 'Failed to create user' });
      }
    }
  });

  app.get('/api/users/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const user = await storage.getUser(id);
      if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get user' });
    }
  });

  // Hotel routes
  app.get('/api/hotels', async (_req: Request, res: Response) => {
    try {
      const hotels = await storage.getHotels();
      res.json(hotels);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get hotels' });
    }
  });

  app.get('/api/hotels/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const hotel = await storage.getHotel(id);
      if (!hotel) {
        res.status(404).json({ message: 'Hotel not found' });
        return;
      }
      res.json(hotel);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get hotel' });
    }
  });

  app.post('/api/hotels', async (req: Request, res: Response) => {
    try {
      const hotelData = insertHotelSchema.parse(req.body);
      const hotel = await storage.createHotel(hotelData);
      res.status(201).json(hotel);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Invalid hotel data', errors: error.errors });
      } else {
        res.status(500).json({ message: 'Failed to create hotel' });
      }
    }
  });

  app.put('/api/hotels/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const hotelData = req.body;
      const hotel = await storage.updateHotel(id, hotelData);
      if (!hotel) {
        res.status(404).json({ message: 'Hotel not found' });
        return;
      }
      res.json(hotel);
    } catch (error) {
      res.status(500).json({ message: 'Failed to update hotel' });
    }
  });

  app.delete('/api/hotels/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteHotel(id);
      if (!success) {
        res.status(404).json({ message: 'Hotel not found' });
        return;
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete hotel' });
    }
  });

  // Activity routes
  app.get('/api/activities', async (_req: Request, res: Response) => {
    try {
      const activities = await storage.getActivities();
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get activities' });
    }
  });

  app.get('/api/activities/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const activity = await storage.getActivity(id);
      if (!activity) {
        res.status(404).json({ message: 'Activity not found' });
        return;
      }
      res.json(activity);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get activity' });
    }
  });

  app.post('/api/activities', async (req: Request, res: Response) => {
    try {
      const activityData = insertActivitySchema.parse(req.body);
      const activity = await storage.createActivity(activityData);
      res.status(201).json(activity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Invalid activity data', errors: error.errors });
      } else {
        res.status(500).json({ message: 'Failed to create activity' });
      }
    }
  });

  app.put('/api/activities/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const activityData = req.body;
      const activity = await storage.updateActivity(id, activityData);
      if (!activity) {
        res.status(404).json({ message: 'Activity not found' });
        return;
      }
      res.json(activity);
    } catch (error) {
      res.status(500).json({ message: 'Failed to update activity' });
    }
  });

  app.delete('/api/activities/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteActivity(id);
      if (!success) {
        res.status(404).json({ message: 'Activity not found' });
        return;
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete activity' });
    }
  });

  // Booking routes
  app.get('/api/bookings', async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.query.userId as string);
      if (isNaN(userId)) {
        res.status(400).json({ message: 'Invalid user ID' });
        return;
      }
      const bookings = await storage.getBookings(userId);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get bookings' });
    }
  });

  app.get('/api/bookings/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const booking = await storage.getBooking(id);
      if (!booking) {
        res.status(404).json({ message: 'Booking not found' });
        return;
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get booking' });
    }
  });

  app.post('/api/bookings', async (req: Request, res: Response) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(bookingData);
      res.status(201).json(booking);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Invalid booking data', errors: error.errors });
      } else {
        res.status(500).json({ message: 'Failed to create booking' });
      }
    }
  });

  app.patch('/api/bookings/:id/status', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      if (!status) {
        res.status(400).json({ message: 'Status is required' });
        return;
      }
      const booking = await storage.updateBookingStatus(id, status);
      if (!booking) {
        res.status(404).json({ message: 'Booking not found' });
        return;
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ message: 'Failed to update booking status' });
    }
  });

  // Partner bookings
  app.get('/api/partners/:id/bookings', async (req: Request, res: Response) => {
    try {
      const partnerId = parseInt(req.params.id);
      const bookings = await storage.getBookingsByPartnerId(partnerId);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get partner bookings' });
    }
  });

  // Itinerary routes
  app.get('/api/itineraries', async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.query.userId as string);
      if (isNaN(userId)) {
        res.status(400).json({ message: 'Invalid user ID' });
        return;
      }
      const itineraries = await storage.getItineraries(userId);
      res.json(itineraries);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get itineraries' });
    }
  });

  app.get('/api/itineraries/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const itinerary = await storage.getItinerary(id);
      if (!itinerary) {
        res.status(404).json({ message: 'Itinerary not found' });
        return;
      }
      res.json(itinerary);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get itinerary' });
    }
  });

  app.post('/api/itineraries', async (req: Request, res: Response) => {
    try {
      const itineraryData = insertItinerarySchema.parse(req.body);
      const itinerary = await storage.createItinerary(itineraryData);
      res.status(201).json(itinerary);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Invalid itinerary data', errors: error.errors });
      } else {
        res.status(500).json({ message: 'Failed to create itinerary' });
      }
    }
  });

  app.put('/api/itineraries/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const itineraryData = req.body;
      const itinerary = await storage.updateItinerary(id, itineraryData);
      if (!itinerary) {
        res.status(404).json({ message: 'Itinerary not found' });
        return;
      }
      res.json(itinerary);
    } catch (error) {
      res.status(500).json({ message: 'Failed to update itinerary' });
    }
  });

  app.delete('/api/itineraries/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteItinerary(id);
      if (!success) {
        res.status(404).json({ message: 'Itinerary not found' });
        return;
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete itinerary' });
    }
  });

  // Map routes
  app.get('/api/maps', async (_req: Request, res: Response) => {
    try {
      const maps = await storage.getMaps();
      res.json(maps);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get maps' });
    }
  });

  app.get('/api/maps/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const map = await storage.getMap(id);
      if (!map) {
        res.status(404).json({ message: 'Map not found' });
        return;
      }
      res.json(map);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get map' });
    }
  });

  // Safety info routes
  app.get('/api/safety-info', async (req: Request, res: Response) => {
    try {
      const category = req.query.category as string;
      let safetyInfo;
      if (category) {
        safetyInfo = await storage.getSafetyInfoByCategory(category);
      } else {
        safetyInfo = await storage.getSafetyInfo();
      }
      res.json(safetyInfo);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get safety information' });
    }
  });

  // Flight routes
  app.get('/api/flights', async (req: Request, res: Response) => {
    try {
      let flights;
      
      if (req.query.search === 'true') {
        // Search with optional filters
        const origin = req.query.origin as string;
        const destination = req.query.destination as string;
        const departureDateStr = req.query.departureDate as string;
        
        let departureDate: Date | undefined;
        if (departureDateStr) {
          departureDate = new Date(departureDateStr);
        }
        
        flights = await storage.searchFlights(origin, destination, departureDate);
      } else {
        flights = await storage.getFlights();
      }
      
      res.json(flights);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get flights' });
    }
  });

  app.get('/api/flights/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const flight = await storage.getFlight(id);
      if (!flight) {
        res.status(404).json({ message: 'Flight not found' });
        return;
      }
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get flight' });
    }
  });

  app.post('/api/flights', async (req: Request, res: Response) => {
    try {
      const flightData = insertFlightSchema.parse(req.body);
      const flight = await storage.createFlight(flightData);
      res.status(201).json(flight);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Invalid flight data', errors: error.errors });
      } else {
        res.status(500).json({ message: 'Failed to create flight' });
      }
    }
  });

  app.put('/api/flights/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const flightData = req.body;
      const flight = await storage.updateFlight(id, flightData);
      if (!flight) {
        res.status(404).json({ message: 'Flight not found' });
        return;
      }
      res.json(flight);
    } catch (error) {
      res.status(500).json({ message: 'Failed to update flight' });
    }
  });

  app.delete('/api/flights/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteFlight(id);
      if (!success) {
        res.status(404).json({ message: 'Flight not found' });
        return;
      }
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete flight' });
    }
  });

  // User suggestions routes
  app.get('/api/suggestions', async (req: Request, res: Response) => {
    try {
      const userId = req.query.userId ? parseInt(req.query.userId as string) : undefined;
      const featured = req.query.featured === 'true';
      
      let suggestions;
      if (userId) {
        suggestions = await storage.getUserSuggestions(userId);
      } else if (featured) {
        suggestions = await storage.getFeaturedSuggestions();
      } else {
        suggestions = await storage.getSuggestions();
      }
      
      res.json(suggestions);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get suggestions' });
    }
  });

  app.get('/api/suggestions/:id', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const suggestion = await storage.getSuggestion(id);
      if (!suggestion) {
        res.status(404).json({ message: 'Suggestion not found' });
        return;
      }
      res.json(suggestion);
    } catch (error) {
      res.status(500).json({ message: 'Failed to get suggestion' });
    }
  });

  app.post('/api/suggestions', async (req: Request, res: Response) => {
    try {
      const suggestionData = insertSuggestionSchema.parse(req.body);
      const suggestion = await storage.createSuggestion(suggestionData);
      res.status(201).json(suggestion);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: 'Invalid suggestion data', errors: error.errors });
      } else {
        res.status(500).json({ message: 'Failed to create suggestion' });
      }
    }
  });

  app.patch('/api/suggestions/:id/status', async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      if (!status) {
        res.status(400).json({ message: 'Status is required' });
        return;
      }
      const suggestion = await storage.updateSuggestionStatus(id, status);
      if (!suggestion) {
        res.status(404).json({ message: 'Suggestion not found' });
        return;
      }
      res.json(suggestion);
    } catch (error) {
      res.status(500).json({ message: 'Failed to update suggestion status' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
