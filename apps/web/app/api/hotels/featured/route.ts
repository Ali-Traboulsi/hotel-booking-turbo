import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";
import { NextResponse } from "next/server";

export async function GET() {
  const hotels: Hotel[] = hotelsData;

  const topRated = [...hotels].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const bestDeals = [...hotels].sort((a, b) => a.price - b.price).slice(0, 5);
  const luxuryPicks = [...hotels]
    .filter((h) => h.price >= 300)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  return NextResponse.json({
    topRated,
    bestDeals,
    luxuryPicks,
  });
}
