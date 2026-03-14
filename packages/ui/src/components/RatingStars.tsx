import type { Hotel } from "@repo/types";

interface RatingStarsProps {
  rating: Hotel["rating"];
}

export default function RatingStars({ rating }: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: fullStars }).map((_, i) => (
        <span key={`full-${i}`} className="text-yellow-400">
          ★
        </span>
      ))}
      {hasHalf && <span className="text-yellow-400">★</span>}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <span key={`empty-${i}`} className="text-gray-300">
          ★
        </span>
      ))}
      <span className="ml-1 text-sm text-gray-600">{rating}</span>
    </div>
  );
}
