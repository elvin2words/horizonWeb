import { 
  users, type User, type InsertUser,
  hotels, type Hotel, type InsertHotel,
  activities, type Activity, type InsertActivity,
  flights, type Flight, type InsertFlight,
  bookings, type Booking, type InsertBooking,
  itineraries, type Itinerary, type InsertItinerary,
  maps, type Map, type InsertMap,
  safetyInfo, type SafetyInfo, type InsertSafetyInfo,
  suggestions, type Suggestion, type InsertSuggestion
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Hotel methods
  getHotels(): Promise<Hotel[]>;
  getHotel(id: number): Promise<Hotel | undefined>;
  createHotel(hotel: InsertHotel): Promise<Hotel>;
  updateHotel(id: number, hotel: Partial<InsertHotel>): Promise<Hotel | undefined>;
  deleteHotel(id: number): Promise<boolean>;
  getHotelsByPartnerId(partnerId: number): Promise<Hotel[]>;
  
  // Activity methods
  getActivities(): Promise<Activity[]>;
  getActivity(id: number): Promise<Activity | undefined>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  updateActivity(id: number, activity: Partial<InsertActivity>): Promise<Activity | undefined>;
  deleteActivity(id: number): Promise<boolean>;
  getActivitiesByPartnerId(partnerId: number): Promise<Activity[]>;
  
  // Flight methods
  getFlights(): Promise<Flight[]>;
  getFlight(id: number): Promise<Flight | undefined>;
  createFlight(flight: InsertFlight): Promise<Flight>;
  updateFlight(id: number, flight: Partial<InsertFlight>): Promise<Flight | undefined>;
  deleteFlight(id: number): Promise<boolean>;
  getFlightsByPartnerId(partnerId: number): Promise<Flight[]>;
  searchFlights(origin?: string, destination?: string, departureDate?: Date): Promise<Flight[]>;
  
  // Booking methods
  getBookings(userId: number): Promise<Booking[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: number, status: string): Promise<Booking | undefined>;
  getBookingsByPartnerId(partnerId: number): Promise<Booking[]>;
  
  // Itinerary methods
  getItineraries(userId: number): Promise<Itinerary[]>;
  getItinerary(id: number): Promise<Itinerary | undefined>;
  createItinerary(itinerary: InsertItinerary): Promise<Itinerary>;
  updateItinerary(id: number, itinerary: Partial<InsertItinerary>): Promise<Itinerary | undefined>;
  deleteItinerary(id: number): Promise<boolean>;
  
  // Map methods
  getMaps(): Promise<Map[]>;
  getMap(id: number): Promise<Map | undefined>;
  createMap(map: InsertMap): Promise<Map>;
  
  // Safety info methods
  getSafetyInfo(): Promise<SafetyInfo[]>;
  getSafetyInfoByCategory(category: string): Promise<SafetyInfo[]>;
  createSafetyInfo(info: InsertSafetyInfo): Promise<SafetyInfo>;
  
  // Suggestion methods
  getSuggestions(): Promise<Suggestion[]>;
  getSuggestion(id: number): Promise<Suggestion | undefined>;
  getUserSuggestions(userId: number): Promise<Suggestion[]>;
  createSuggestion(suggestion: InsertSuggestion): Promise<Suggestion>;
  updateSuggestionStatus(id: number, status: string): Promise<Suggestion | undefined>;
  getFeaturedSuggestions(): Promise<Suggestion[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private hotels: Map<number, Hotel>;
  private activities: Map<number, Activity>;
  private flights: Map<number, Flight>;
  private bookings: Map<number, Booking>;
  private itineraries: Map<number, Itinerary>;
  private maps: Map<number, Map>;
  private safetyInfos: Map<number, SafetyInfo>;
  private suggestions: Map<number, Suggestion>;
  
  private currentUserId: number;
  private currentHotelId: number;
  private currentActivityId: number;
  private currentFlightId: number;
  private currentBookingId: number;
  private currentItineraryId: number;
  private currentMapId: number;
  private currentSafetyInfoId: number;
  private currentSuggestionId: number;

  constructor() {
    this.users = new Map();
    this.hotels = new Map();
    this.activities = new Map();
    this.flights = new Map();
    this.bookings = new Map();
    this.itineraries = new Map();
    this.maps = new Map();
    this.safetyInfos = new Map();
    this.suggestions = new Map();
    
    this.currentUserId = 1;
    this.currentHotelId = 1;
    this.currentActivityId = 1;
    this.currentFlightId = 1;
    this.currentBookingId = 1;
    this.currentItineraryId = 1;
    this.currentMapId = 1;
    this.currentSafetyInfoId = 1;
    this.currentSuggestionId = 1;
    
    // Initialize with sample data
    this.initializeData();
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Hotel methods
  async getHotels(): Promise<Hotel[]> {
    return Array.from(this.hotels.values());
  }
  
  async getHotel(id: number): Promise<Hotel | undefined> {
    return this.hotels.get(id);
  }
  
  async createHotel(hotel: InsertHotel): Promise<Hotel> {
    const id = this.currentHotelId++;
    const newHotel: Hotel = { ...hotel, id };
    this.hotels.set(id, newHotel);
    return newHotel;
  }
  
  async updateHotel(id: number, hotel: Partial<InsertHotel>): Promise<Hotel | undefined> {
    const existingHotel = this.hotels.get(id);
    if (!existingHotel) return undefined;
    
    const updatedHotel = { ...existingHotel, ...hotel };
    this.hotels.set(id, updatedHotel);
    return updatedHotel;
  }
  
  async deleteHotel(id: number): Promise<boolean> {
    return this.hotels.delete(id);
  }
  
  async getHotelsByPartnerId(partnerId: number): Promise<Hotel[]> {
    return Array.from(this.hotels.values()).filter(
      hotel => hotel.partnerId === partnerId
    );
  }
  
  // Activity methods
  async getActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values());
  }
  
  async getActivity(id: number): Promise<Activity | undefined> {
    return this.activities.get(id);
  }
  
  async createActivity(activity: InsertActivity): Promise<Activity> {
    const id = this.currentActivityId++;
    const newActivity: Activity = { ...activity, id };
    this.activities.set(id, newActivity);
    return newActivity;
  }
  
  async updateActivity(id: number, activity: Partial<InsertActivity>): Promise<Activity | undefined> {
    const existingActivity = this.activities.get(id);
    if (!existingActivity) return undefined;
    
    const updatedActivity = { ...existingActivity, ...activity };
    this.activities.set(id, updatedActivity);
    return updatedActivity;
  }
  
  async deleteActivity(id: number): Promise<boolean> {
    return this.activities.delete(id);
  }
  
  async getActivitiesByPartnerId(partnerId: number): Promise<Activity[]> {
    return Array.from(this.activities.values()).filter(
      activity => activity.partnerId === partnerId
    );
  }
  
  // Flight methods
  async getFlights(): Promise<Flight[]> {
    return Array.from(this.flights.values());
  }
  
  async getFlight(id: number): Promise<Flight | undefined> {
    return this.flights.get(id);
  }
  
  async createFlight(flight: InsertFlight): Promise<Flight> {
    const id = this.currentFlightId++;
    const newFlight: Flight = { ...flight, id };
    this.flights.set(id, newFlight);
    return newFlight;
  }
  
  async updateFlight(id: number, flight: Partial<InsertFlight>): Promise<Flight | undefined> {
    const existingFlight = this.flights.get(id);
    if (!existingFlight) return undefined;
    
    const updatedFlight = { ...existingFlight, ...flight };
    this.flights.set(id, updatedFlight);
    return updatedFlight;
  }
  
  async deleteFlight(id: number): Promise<boolean> {
    return this.flights.delete(id);
  }
  
  async getFlightsByPartnerId(partnerId: number): Promise<Flight[]> {
    return Array.from(this.flights.values()).filter(
      flight => flight.partnerId === partnerId
    );
  }
  
  async searchFlights(origin?: string, destination?: string, departureDate?: Date): Promise<Flight[]> {
    let results = Array.from(this.flights.values());
    
    if (origin) {
      results = results.filter(flight => 
        flight.origin.toLowerCase().includes(origin.toLowerCase()) ||
        flight.originChinese.includes(origin)
      );
    }
    
    if (destination) {
      results = results.filter(flight => 
        flight.destination.toLowerCase().includes(destination.toLowerCase()) ||
        flight.destinationChinese.includes(destination)
      );
    }
    
    if (departureDate) {
      const departureDateString = departureDate.toISOString().split('T')[0];
      results = results.filter(flight => 
        flight.departureDate.toISOString().split('T')[0] === departureDateString
      );
    }
    
    return results;
  }
  
  // Booking methods
  async getBookings(userId: number): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(
      booking => booking.userId === userId
    );
  }
  
  async getBooking(id: number): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }
  
  async createBooking(booking: InsertBooking): Promise<Booking> {
    const id = this.currentBookingId++;
    const newBooking: Booking = { ...booking, id, createdAt: new Date() };
    this.bookings.set(id, newBooking);
    return newBooking;
  }
  
  async updateBookingStatus(id: number, status: string): Promise<Booking | undefined> {
    const existingBooking = this.bookings.get(id);
    if (!existingBooking) return undefined;
    
    const updatedBooking = { ...existingBooking, status };
    this.bookings.set(id, updatedBooking);
    return updatedBooking;
  }
  
  async getBookingsByPartnerId(partnerId: number): Promise<Booking[]> {
    // Get hotels and activities owned by the partner
    const partnerHotels = await this.getHotelsByPartnerId(partnerId);
    const partnerActivities = await this.getActivitiesByPartnerId(partnerId);
    
    const partnerHotelIds = partnerHotels.map(hotel => hotel.id);
    const partnerActivityIds = partnerActivities.map(activity => activity.id);
    
    // Return bookings for the partner's hotels and activities
    return Array.from(this.bookings.values()).filter(booking => {
      if (booking.itemType === 'hotel') {
        return partnerHotelIds.includes(booking.itemId);
      } else if (booking.itemType === 'activity') {
        return partnerActivityIds.includes(booking.itemId);
      }
      return false;
    });
  }
  
  // Itinerary methods
  async getItineraries(userId: number): Promise<Itinerary[]> {
    return Array.from(this.itineraries.values()).filter(
      itinerary => itinerary.userId === userId
    );
  }
  
  async getItinerary(id: number): Promise<Itinerary | undefined> {
    return this.itineraries.get(id);
  }
  
  async createItinerary(itinerary: InsertItinerary): Promise<Itinerary> {
    const id = this.currentItineraryId++;
    const newItinerary: Itinerary = { ...itinerary, id, createdAt: new Date() };
    this.itineraries.set(id, newItinerary);
    return newItinerary;
  }
  
  async updateItinerary(id: number, itinerary: Partial<InsertItinerary>): Promise<Itinerary | undefined> {
    const existingItinerary = this.itineraries.get(id);
    if (!existingItinerary) return undefined;
    
    const updatedItinerary = { ...existingItinerary, ...itinerary };
    this.itineraries.set(id, updatedItinerary);
    return updatedItinerary;
  }
  
  async deleteItinerary(id: number): Promise<boolean> {
    return this.itineraries.delete(id);
  }
  
  // Map methods
  async getMaps(): Promise<Map[]> {
    return Array.from(this.maps.values());
  }
  
  async getMap(id: number): Promise<Map | undefined> {
    return this.maps.get(id);
  }
  
  async createMap(map: InsertMap): Promise<Map> {
    const id = this.currentMapId++;
    const newMap: Map = { ...map, id };
    this.maps.set(id, newMap);
    return newMap;
  }
  
  // Safety info methods
  async getSafetyInfo(): Promise<SafetyInfo[]> {
    return Array.from(this.safetyInfos.values());
  }
  
  async getSafetyInfoByCategory(category: string): Promise<SafetyInfo[]> {
    return Array.from(this.safetyInfos.values()).filter(
      info => info.category === category
    );
  }
  
  async createSafetyInfo(info: InsertSafetyInfo): Promise<SafetyInfo> {
    const id = this.currentSafetyInfoId++;
    const newInfo: SafetyInfo = { ...info, id };
    this.safetyInfos.set(id, newInfo);
    return newInfo;
  }
  
  // Suggestion methods
  async getSuggestions(): Promise<Suggestion[]> {
    return Array.from(this.suggestions.values());
  }
  
  async getSuggestion(id: number): Promise<Suggestion | undefined> {
    return this.suggestions.get(id);
  }
  
  async getUserSuggestions(userId: number): Promise<Suggestion[]> {
    return Array.from(this.suggestions.values()).filter(
      suggestion => suggestion.userId === userId
    );
  }
  
  async createSuggestion(suggestion: InsertSuggestion): Promise<Suggestion> {
    const id = this.currentSuggestionId++;
    const newSuggestion: Suggestion = { ...suggestion, id, createdAt: new Date() };
    this.suggestions.set(id, newSuggestion);
    return newSuggestion;
  }
  
  async updateSuggestionStatus(id: number, status: string): Promise<Suggestion | undefined> {
    const existingSuggestion = this.suggestions.get(id);
    if (!existingSuggestion) return undefined;
    
    const updatedSuggestion = { ...existingSuggestion, status };
    this.suggestions.set(id, updatedSuggestion);
    return updatedSuggestion;
  }
  
  async getFeaturedSuggestions(): Promise<Suggestion[]> {
    return Array.from(this.suggestions.values()).filter(
      suggestion => suggestion.status === "featured"
    );
  }
  
  // Initialize sample data
  private initializeData() {
    // Create a partner account
    const partner = this.createUser({
      username: "touroperator",
      password: "password123",
      name: "Victoria Falls Tour Operator",
      email: "partner@example.com",
      phone: "+263123456789",
      role: "partner"
    });
    
    // Sample hotels
    this.createHotel({
      name: "Victoria Falls Hotel",
      nameChinese: "维多利亚瀑布酒店",
      description: "Luxury hotel with views of Victoria Falls",
      descriptionChinese: "能观赏维多利亚瀑布的豪华酒店",
      address: "1 Mallet Drive, Victoria Falls, Zimbabwe",
      addressChinese: "津巴布韦维多利亚瀑布马莱特大道1号",
      imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      price: 180,
      rating: 5,
      reviewCount: 128,
      distanceFromFalls: "0.5km",
      amenities: ["Breakfast included", "Free WiFi", "Pool"],
      partnerId: 1
    });
    
    this.createHotel({
      name: "Zambezi River Lodge",
      nameChinese: "赞比西河旅馆",
      description: "Safari lodge with modern amenities",
      descriptionChinese: "带现代化设施的野生动物园旅馆",
      address: "Riverside Road, Victoria Falls, Zimbabwe",
      addressChinese: "津巴布韦维多利亚瀑布河滨路",
      imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      price: 120,
      rating: 4,
      reviewCount: 95,
      distanceFromFalls: "2km",
      amenities: ["Safari view", "Free WiFi", "Restaurant"],
      partnerId: 1
    });
    
    // Sample activities
    this.createActivity({
      name: "Helicopter Tour Over Victoria Falls",
      nameChinese: "维多利亚瀑布直升机之旅",
      description: "Experience the majestic Victoria Falls from above with our guided helicopter tour.",
      descriptionChinese: "通过我们的直升机导览游览，从空中体验雄伟的维多利亚瀑布。",
      imageUrl: "https://pixabay.com/get/gdd3ef765727881108556821a13dfc6cc8c753040fcaf99731402a9e7934ca8479fa2f821a928e6d84d98e641c3c849d0401bd054135f206c5870c447fbfaa788_1280.jpg",
      price: 150,
      duration: "30 minutes",
      durationChinese: "30分钟",
      rating: 5,
      reviewCount: 210,
      partnerId: 1
    });
    
    this.createActivity({
      name: "Zambezi National Park Safari",
      nameChinese: "赞比西国家公园野生动物园",
      description: "Discover the wildlife of Zimbabwe with our expert guides in a 4x4 safari vehicle.",
      descriptionChinese: "在我们专业向导带领下，乘坐4x4越野车探索津巴布韦的野生动物。",
      imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      price: 95,
      duration: "5 hours",
      durationChinese: "5小时",
      rating: 4,
      reviewCount: 178,
      partnerId: 1
    });
    
    // Sample maps
    this.createMap({
      name: "Victoria Falls Town",
      nameChinese: "维多利亚瀑布镇",
      mapUrl: "/maps/victoria-falls-town.json",
      thumbnailUrl: "https://images.unsplash.com/photo-1535262412227-85541e910204?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80",
      size: 2048
    });
    
    this.createMap({
      name: "Zambezi National Park",
      nameChinese: "赞比西国家公园",
      mapUrl: "/maps/zambezi-national-park.json",
      thumbnailUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      size: 3072
    });
    
    this.createMap({
      name: "Hwange Day Trip",
      nameChinese: "万基一日游",
      mapUrl: "/maps/hwange-day-trip.json",
      thumbnailUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
      size: 1536
    });
    
    // Sample safety info
    this.createSafetyInfo({
      title: "Stay on designated paths",
      titleChinese: "在指定的路径上行走",
      content: "Stay on designated paths when visiting Victoria Falls",
      contentChinese: "参观维多利亚瀑布时请走指定路径",
      category: "tips"
    });
    
    this.createSafetyInfo({
      title: "Protect valuables",
      titleChinese: "保护贵重物品",
      content: "Protect valuables and avoid displaying expensive items",
      contentChinese: "保护贵重物品，避免展示昂贵物品",
      category: "tips"
    });
    
    this.createSafetyInfo({
      title: "Use insect repellent",
      titleChinese: "使用驱虫剂",
      content: "Use insect repellent and take malaria prevention measures",
      contentChinese: "使用驱虫剂并采取预防疟疾的措施",
      category: "tips"
    });
    
    this.createSafetyInfo({
      title: "Drink bottled water",
      titleChinese: "饮用瓶装水",
      content: "Drink bottled water and be cautious with street food",
      contentChinese: "饮用瓶装水，对街头食品要谨慎",
      category: "tips"
    });
    
    this.createSafetyInfo({
      title: "Carry a copy of your passport",
      titleChinese: "携带护照副本",
      content: "Always carry a copy of your passport and visa",
      contentChinese: "始终携带护照和签证复印件",
      category: "tips"
    });
    
    this.createSafetyInfo({
      title: "Victoria Falls Medical Centre",
      titleChinese: "维多利亚瀑布医疗中心",
      content: "354 Parkway Drive, Victoria Falls\nPhone: +263-83-2844661",
      contentChinese: "津巴布韦维多利亚瀑布公园大道354号\n电话：+263-83-2844661",
      category: "medical"
    });
    
    this.createSafetyInfo({
      title: "Victoria Falls Hospital",
      titleChinese: "维多利亚瀑布医院",
      content: "112 Wood Road, Victoria Falls\nPhone: +263-83-2842111",
      contentChinese: "津巴布韦维多利亚瀑布伍德路112号\n电话：+263-83-2842111",
      category: "medical"
    });
    
    this.createSafetyInfo({
      title: "Emergency Contacts",
      titleChinese: "紧急联系方式",
      content: "Police: 999 / +263-83-2842121\nAmbulance: 994 / +263-83-2842532\nChinese Embassy: +263-242-746197",
      contentChinese: "警察：999 / +263-83-2842121\n救护车：994 / +263-83-2842532\n中国大使馆：+263-242-746197",
      category: "emergency"
    });
  }
}

export const storage = new MemStorage();
