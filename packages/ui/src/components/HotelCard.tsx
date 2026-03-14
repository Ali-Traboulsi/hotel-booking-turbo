import type { Hotel } from "@repo/types";
import Image from "next/image";
import Link from "next/link";
import RatingStars from "./RatingStars";

interface HotelCardProps {
  hotel: Hotel;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export default function HotelCard({
  hotel,
  checkIn,
  checkOut,
  guests,
}: HotelCardProps) {
  const query = new URLSearchParams();
  if (checkIn) query.set("checkIn", checkIn);
  if (checkOut) query.set("checkOut", checkOut);
  if (guests) query.set("guests", guests);
  const qs = query.toString();
  const href = `/hotel/${hotel.id}${qs ? `?${qs}` : ""}`;

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden transition hover:shadow-md">
      <div className="relative h-48 w-full">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{hotel.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{hotel.city}</p>
        <RatingStars rating={hotel.rating} />
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xl font-bold text-blue-600">
            ${hotel.price}
            <span className="text-sm font-normal text-gray-500"> / night</span>
          </p>
          <Link
            href={href}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
          >
            Book
          </Link>
        </div>
      </div>
    </div>
  );
}
