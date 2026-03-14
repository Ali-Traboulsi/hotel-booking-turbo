import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";
import { NextResponse } from "next/server";

export async function GET() {
  const hotels: Hotel[] = hotelsData;

  const totalHotels = hotels.length;
  const cities = [...new Set(hotels.map((h) => h.city))];
  const avgPrice = Math.round(
    hotels.reduce((sum, h) => sum + h.price, 0) / totalHotels,
  );
  const avgRating = +(
    hotels.reduce((sum, h) => sum + h.rating, 0) / totalHotels
  ).toFixed(1);
  const priceRange = {
    min: Math.min(...hotels.map((h) => h.price)),
    max: Math.max(...hotels.map((h) => h.price)),
  };
  const topCity = cities
    .map((city) => ({
      city,
      count: hotels.filter((h) => h.city === city).length,
      avgRating: +(
        hotels
          .filter((h) => h.city === city)
          .reduce((s, h) => s + h.rating, 0) /
        hotels.filter((h) => h.city === city).length
      ).toFixed(1),
    }))
    .sort((a, b) => b.count - a.count);

  return NextResponse.json({
    totalHotels,
    totalCities: cities.length,
    avgPrice,
    avgRating,
    priceRange,
    citiesBreakdown: topCity,
  });
}
