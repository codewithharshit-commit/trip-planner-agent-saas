// lib/types/toolOutputs.ts

import { z } from "zod";

/** Hotel option returned by the hotels tool */
export const HotelOptionSchema = z.object({
  name: z.string(),
  rating: z.number().optional(),
  pricePerNightUsd: z.number().optional(),
  address: z.string().optional(),
  url: z.string().optional(),
});
export type HotelOption = z.infer<typeof HotelOptionSchema>;

/** Route information returned by the maps tool */
export const RouteInfoSchema = z.object({
  distanceKm: z.number(),
  durationMinutes: z.number(),
  steps: z.array(z.string()),
  polyline: z.string().optional(),
});
export type RouteInfo = z.infer<typeof RouteInfoSchema>;

/** Flight option returned by the flights tool */
export const FlightOptionSchema = z.object({
  airline: z.string(),
  flightNumber: z.string(),
  departureTime: z.string(), // ISO string
  arrivalTime: z.string(),
  priceUsd: z.number(),
  durationMinutes: z.number(),
});
export type FlightOption = z.infer<typeof FlightOptionSchema>;

/** Restaurant option */
export const RestaurantOptionSchema = z.object({
  name: z.string(),
  rating: z.number().optional(),
  cuisine: z.string().optional(),
  priceLevel: z.string().optional(),
  address: z.string().optional(),
  url: z.string().optional(),
});
export type RestaurantOption = z.infer<typeof RestaurantOptionSchema>;

/** Attraction */
export const AttractionSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  category: z.string().optional(),
  rating: z.number().optional(),
  location: z.string().optional(),
});
export type Attraction = z.infer<typeof AttractionSchema>;

/** News item */
export const NewsItemSchema = z.object({
  title: z.string(),
  source: z.string().optional(),
  url: z.string(),
  publishedAt: z.string(), // ISO date
  summary: z.string().optional(),
});
export type NewsItem = z.infer<typeof NewsItemSchema>;

/** Travel advisory */
export const AdvisorySchema = z.object({
  country: z.string(),
  level: z.enum(["low", "medium", "high", "very_high"]),
  description: z.string(),
});
export type Advisory = z.infer<typeof AdvisorySchema>;

/** Currency conversion result */
export const CurrencyConversionSchema = z.object({
  from: z.string(),
  to: z.string(),
  rate: z.number(),
  timestamp: z.string(),
});
export type CurrencyConversion = z.infer<typeof CurrencyConversionSchema>;

/** Budget estimate */
export const BudgetEstimateSchema = z.object({
  totalUsd: z.number(),
  breakdown: z.record(z.string(), z.number()), // e.g., { flights: 500, hotels: 300, food: 200 }
});
export type BudgetEstimate = z.infer<typeof BudgetEstimateSchema>;
