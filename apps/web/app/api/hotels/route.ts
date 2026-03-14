import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const destination = searchParams.get("destination") || "";
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || Infinity;
  const minRating = Number(searchParams.get("minRating")) || 0;
  const sort = searchParams.get("sort") || "default";
  const limit = Number(searchParams.get("limit")) || 25;
  const offset = Number(searchParams.get("offset")) || 0;

  let hotels: Hotel[] = hotelsData;

  if (destination) {
    const q = destination.toLowerCase();
    hotels = hotels.filter(
      (h) =>
        h.city.toLowerCase().includes(q) || h.name.toLowerCase().includes(q),
    );
  }

  hotels = hotels.filter(
    (h) => h.price >= minPrice && h.price <= maxPrice && h.rating >= minRating,
  );

  switch (sort) {
    case "price-asc":
      hotels.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      hotels.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      hotels.sort((a, b) => b.rating - a.rating);
      break;
    case "rating-asc":
      hotels.sort((a, b) => a.rating - b.rating);
      break;
  }

  const total = hotels.length;
  const paginated = hotels.slice(offset, offset + limit);

  return NextResponse.json({
    hotels: paginated,
    total,
    limit,
    offset,
  });
}
