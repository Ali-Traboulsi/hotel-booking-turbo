import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";
import SearchForm from "@repo/ui/components/SearchForm";

export default function HomePage() {
  const hotels: Hotel[] = hotelsData;
  const cities = Array.from(new Set(hotels.map((h) => h.city))).sort();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Find Your Perfect Stay
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Search from hundreds of hotels worldwide. Best prices guaranteed.
        </p>
      </div>
      <SearchForm cities={cities} />
    </div>
  );
}
