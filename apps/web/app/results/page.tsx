"use client";

import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";
import HotelCard from "@repo/ui/components/HotelCard";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";

type SortOption = "default" | "price-asc" | "price-desc" | "rating-desc";

function ResultsContent() {
  const searchParams = useSearchParams();
  const destination = searchParams.get("destination") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = searchParams.get("guests") || "1";

  const [sort, setSort] = useState<SortOption>("default");

  const hotels: Hotel[] = hotelsData;

  const filteredAndSorted = useMemo(() => {
    let result = hotels;

    if (destination) {
      const query = destination.toLowerCase();
      result = result.filter(
        (h) =>
          h.city.toLowerCase().includes(query) ||
          h.name.toLowerCase().includes(query),
      );
    }

    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [hotels, destination, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {destination ? `Hotels in "${destination}"` : "All Hotels"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {filteredAndSorted.length} hotel
            {filteredAndSorted.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-gray-600">
            Sort by:
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating: High to Low</option>
          </select>
        </div>
      </div>

      {filteredAndSorted.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-gray-500">
            No hotels found. Try a different destination.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSorted.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 text-center text-gray-500">
          Loading results...
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
