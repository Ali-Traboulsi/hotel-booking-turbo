"use client";

import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";
import BookingForm from "@repo/ui/components/BookingForm";
import RatingStars from "@repo/ui/components/RatingStars";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, use } from "react";

function HotelContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = searchParams.get("guests") || "1";

  const hotels: Hotel[] = hotelsData;
  const hotel = hotels.find((h) => h.id === Number(id));

  if (!hotel) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Hotel Not Found
        </h1>
        <Link href="/" className="text-blue-600 hover:underline">
          ← Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link
        href="/results"
        className="inline-flex items-center text-sm text-blue-600 hover:underline mb-6"
      >
        ← Back to Results
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="relative h-64 md:h-96 w-full rounded-xl overflow-hidden mb-6">
            <Image
              src={hotel.image}
              alt={hotel.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {hotel.name}
          </h1>
          <p className="text-gray-500 mb-3">{hotel.city}</p>
          <RatingStars rating={hotel.rating} />
          <p className="mt-4 text-gray-700 leading-relaxed">
            {hotel.description}
          </p>
          <p className="mt-4 text-2xl font-bold text-blue-600">
            ${hotel.price}
            <span className="text-base font-normal text-gray-500">
              {" "}
              / night
            </span>
          </p>
        </div>

        <div>
          <BookingForm
            hotel={hotel}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={guests}
          />
        </div>
      </div>
    </div>
  );
}

export default function HotelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-8 text-center text-gray-500">
          Loading hotel...
        </div>
      }
    >
      <HotelContent params={params} />
    </Suspense>
  );
}
