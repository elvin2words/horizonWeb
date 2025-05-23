import { pgTable, text, serial, integer, boolean, date, time, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User schema
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  role: text("role").default("user").notNull(), // user, partner, admin
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
  email: true,
  phone: true,
  role: true,
});

// Hotels schema
export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  nameChinese: text("name_chinese").notNull(),
  description: text("description").notNull(),
  descriptionChinese: text("description_chinese").notNull(),
  address: text("address").notNull(),
  addressChinese: text("address_chinese").notNull(),
  imageUrl: text("image_url").notNull(),
  price: integer("price").notNull(), // in USD
  rating: integer("rating").notNull(),
  reviewCount: integer("review_count").notNull(),
  distanceFromFalls: text("distance_from_falls").notNull(),
  amenities: text("amenities").array().notNull(),
  partnerId: integer("partner_id").notNull(),
});

export const insertHotelSchema = createInsertSchema(hotels).pick({
  name: true,
  nameChinese: true,
  description: true,
  descriptionChinese: true,
  address: true,
  addressChinese: true,
  imageUrl: true,
  price: true,
  rating: true,
  reviewCount: true,
  distanceFromFalls: true,
  amenities: true,
  partnerId: true,
});

// Activities schema
export const activities = pgTable("activities", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  nameChinese: text("name_chinese").notNull(),
  description: text("description").notNull(),
  descriptionChinese: text("description_chinese").notNull(),
  imageUrl: text("image_url").notNull(),
  price: integer("price").notNull(), // in USD
  duration: text("duration").notNull(),
  durationChinese: text("duration_chinese").notNull(),
  rating: integer("rating").notNull(),
  reviewCount: integer("review_count").notNull(),
  partnerId: integer("partner_id").notNull(),
});

export const insertActivitySchema = createInsertSchema(activities).pick({
  name: true,
  nameChinese: true,
  description: true,
  descriptionChinese: true,
  imageUrl: true,
  price: true,
  duration: true,
  durationChinese: true,
  rating: true,
  reviewCount: true,
  partnerId: true,
});

// Flights schema
export const flights = pgTable("flights", {
  id: serial("id").primaryKey(),
  airline: text("airline").notNull(),
  airlineChinese: text("airline_chinese").notNull(),
  flightNumber: text("flight_number").notNull(),
  origin: text("origin").notNull(),
  originChinese: text("origin_chinese").notNull(),
  destination: text("destination").notNull(),
  destinationChinese: text("destination_chinese").notNull(),
  departureDate: date("departure_date").notNull(),
  departureTime: time("departure_time").notNull(),
  arrivalDate: date("arrival_date").notNull(),
  arrivalTime: time("arrival_time").notNull(),
  price: integer("price").notNull(), // in USD
  availableSeats: integer("available_seats").notNull(),
  class: text("class").notNull(), // economy, business, first
  imageUrl: text("image_url").notNull(),
  partnerId: integer("partner_id").notNull(),
});

export const insertFlightSchema = createInsertSchema(flights).pick({
  airline: true,
  airlineChinese: true,
  flightNumber: true,
  origin: true,
  originChinese: true,
  destination: true,
  destinationChinese: true,
  departureDate: true,
  departureTime: true,
  arrivalDate: true,
  arrivalTime: true,
  price: true,
  availableSeats: true,
  class: true,
  imageUrl: true,
  partnerId: true,
});

// Bookings schema
export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  itemId: integer("item_id").notNull(),
  itemType: text("item_type").notNull(), // hotel, activity, or flight
  startDate: date("start_date").notNull(),
  endDate: date("end_date"), // null for activities/flights that don't need an end date
  guests: integer("guests").notNull(),
  status: text("status").default("pending").notNull(), // pending, confirmed, completed, cancelled
  totalPrice: integer("total_price").notNull(), // in USD
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertBookingSchema = createInsertSchema(bookings).pick({
  userId: true,
  itemId: true,
  itemType: true,
  startDate: true,
  endDate: true,
  guests: true,
  status: true,
  totalPrice: true,
});

// Itineraries schema
export const itineraries = pgTable("itineraries", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  date: date("date").notNull(),
  activities: integer("activity_id").array().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertItinerarySchema = createInsertSchema(itineraries).pick({
  userId: true,
  name: true,
  date: true,
  activities: true,
});

// Maps schema
export const maps = pgTable("maps", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  nameChinese: text("name_chinese").notNull(),
  mapUrl: text("map_url").notNull(),
  thumbnailUrl: text("thumbnail_url").notNull(),
  size: integer("size").notNull(), // in KB for tracking download size
});

export const insertMapSchema = createInsertSchema(maps).pick({
  name: true,
  nameChinese: true,
  mapUrl: true,
  thumbnailUrl: true,
  size: true,
});

// Safety Information schema
export const safetyInfo = pgTable("safety_info", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  titleChinese: text("title_chinese").notNull(),
  content: text("content").notNull(),
  contentChinese: text("content_chinese").notNull(),
  category: text("category").notNull(), // tips, emergency, medical
});

export const insertSafetyInfoSchema = createInsertSchema(safetyInfo).pick({
  title: true,
  titleChinese: true,
  content: true,
  contentChinese: true,
  category: true,
});

// User Suggestions schema
export const suggestions = pgTable("suggestions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(), // activity, dining, tour, improvement
  rating: integer("rating").notNull(), // 1-5 star rating
  imageUrl: text("image_url"), // Optional image
  status: text("status").default("pending").notNull(), // pending, approved, featured
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSuggestionSchema = createInsertSchema(suggestions).pick({
  userId: true,
  title: true,
  content: true,
  category: true,
  rating: true,
  imageUrl: true,
  status: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Hotel = typeof hotels.$inferSelect;
export type InsertHotel = z.infer<typeof insertHotelSchema>;

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = z.infer<typeof insertActivitySchema>;

export type Flight = typeof flights.$inferSelect;
export type InsertFlight = z.infer<typeof insertFlightSchema>;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

export type Itinerary = typeof itineraries.$inferSelect;
export type InsertItinerary = z.infer<typeof insertItinerarySchema>;

export type Map = typeof maps.$inferSelect;
export type InsertMap = z.infer<typeof insertMapSchema>;

export type SafetyInfo = typeof safetyInfo.$inferSelect;
export type InsertSafetyInfo = z.infer<typeof insertSafetyInfoSchema>;

export type Suggestion = typeof suggestions.$inferSelect;
export type InsertSuggestion = z.infer<typeof insertSuggestionSchema>;
