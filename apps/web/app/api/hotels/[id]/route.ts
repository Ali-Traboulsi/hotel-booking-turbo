import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const hotels: Hotel[] = hotelsData;
  const hotel = hotels.find((h) => h.id === Number(id));

  if (!hotel) {
    return NextResponse.json({ error: "Hotel not found" }, { status: 404 });
  }

  // Find similar hotels (same city or similar price range ±50)
  const similar = hotels
    .filter(
      (h) =>
        h.id !== hotel.id &&
        (h.city === hotel.city || Math.abs(h.price - hotel.price) <= 50),
    )
    .slice(0, 4);

  return NextResponse.json({ hotel, similar });
}
