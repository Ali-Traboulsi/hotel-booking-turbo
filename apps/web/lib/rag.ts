import hotelsData from "@/data/hotels.json";
import type { Hotel } from "@repo/types";

const hotels: Hotel[] = hotelsData;

// Simple tokenizer: lowercase + split on non-alphanumeric
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

// TF-IDF-like scoring for relevance
function computeRelevance(query: string, hotel: Hotel): number {
  const queryTokens = tokenize(query);
  const hotelText =
    `${hotel.name} ${hotel.city} ${hotel.description}`.toLowerCase();
  const hotelTokens = tokenize(hotelText);

  let score = 0;
  for (const qt of queryTokens) {
    // Exact match in city or name gets high score
    if (hotel.city.toLowerCase().includes(qt)) score += 10;
    if (hotel.name.toLowerCase().includes(qt)) score += 8;
    // Match in description
    const descMatches = hotelTokens.filter((t) => t.includes(qt)).length;
    score += descMatches * 2;
  }

  return score;
}

interface ParsedIntent {
  type:
    | "search"
    | "recommend"
    | "compare"
    | "info"
    | "budget"
    | "luxury"
    | "greeting"
    | "unknown";
  city?: string;
  maxPrice?: number;
  minRating?: number;
  hotelName?: string;
}

const allCities = [...new Set(hotels.map((h) => h.city.toLowerCase()))];

function parseIntent(query: string): ParsedIntent {
  const q = query.toLowerCase();

  // Greeting
  if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|what's up)/.test(q)) {
    return { type: "greeting" };
  }

  // Budget
  if (/cheap|budget|affordable|inexpensive|low.?cost|under\s*\$?\d+/.test(q)) {
    const priceMatch = q.match(/under\s*\$?(\d+)/);
    return {
      type: "budget",
      maxPrice: priceMatch ? Number(priceMatch[1]) : 200,
    };
  }

  // Luxury
  if (
    /luxury|luxurious|premium|high.?end|expensive|5.?star|exclusive/.test(q)
  ) {
    return { type: "luxury" };
  }

  // Compare
  if (/compare|vs|versus|difference|between/.test(q)) {
    return { type: "compare" };
  }

  // Specific city search
  const foundCity = allCities.find((c) => q.includes(c));
  if (foundCity) {
    return {
      type: "search",
      city: foundCity,
    };
  }

  // Recommendation
  if (/recommend|suggest|best|top|where.*should|what.*hotel/.test(q)) {
    return { type: "recommend" };
  }

  // General info
  if (/how many|total|all|list|available|options/.test(q)) {
    return { type: "info" };
  }

  return { type: "unknown" };
}

function formatHotelBrief(h: Hotel): string {
  return `**${h.name}** in ${h.city} — $${h.price}/night, ⭐ ${h.rating}/5`;
}

function formatHotelDetailed(h: Hotel): string {
  return `🏨 **${h.name}**\n📍 ${h.city} | 💰 $${h.price}/night | ⭐ ${h.rating}/5\n${h.description}`;
}

export function generateResponse(userMessage: string): string {
  const intent = parseIntent(userMessage);

  switch (intent.type) {
    case "greeting":
      return `Hello! 👋 I'm your AI Hotel Concierge. I know all about our ${hotels.length} hotels across ${allCities.length} destinations.\n\nI can help you:\n• Find hotels in a specific city\n• Get budget-friendly or luxury recommendations\n• Compare hotels\n• Answer questions about our properties\n\nWhat are you looking for?`;

    case "budget": {
      const maxP = intent.maxPrice || 200;
      const budgetHotels = [...hotels]
        .filter((h) => h.price <= maxP)
        .sort((a, b) => a.price - b.price)
        .slice(0, 5);

      if (budgetHotels.length === 0) {
        return `I couldn't find hotels under $${maxP}/night. Our most affordable option is **${[...hotels].sort((a, b) => a.price - b.price)[0]!.name}** at $${[...hotels].sort((a, b) => a.price - b.price)[0]!.price}/night.`;
      }

      return `💰 Here are the best budget-friendly hotels (under $${maxP}/night):\n\n${budgetHotels.map((h, i) => `${i + 1}. ${formatHotelBrief(h)}`).join("\n")}\n\nWant more details about any of these?`;
    }

    case "luxury": {
      const luxuryHotels = [...hotels]
        .filter((h) => h.price >= 300)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

      if (luxuryHotels.length === 0) {
        return "We don't have any luxury-tier hotels at the moment, but I can recommend our highest-rated properties instead!";
      }

      return `✨ Our finest luxury properties:\n\n${luxuryHotels.map((h, i) => `${i + 1}. ${formatHotelDetailed(h)}`).join("\n\n")}\n\nThese are our most exclusive stays. Interested in booking any of them?`;
    }

    case "search": {
      const cityHotels = hotels.filter(
        (h) => h.city.toLowerCase() === intent.city,
      );

      if (cityHotels.length === 0) {
        const similar = hotels
          .map((h) => ({ hotel: h, score: computeRelevance(userMessage, h) }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 3);

        if (similar.length > 0) {
          return `I don't have exact matches for that city, but here are some similar options:\n\n${similar.map((r, i) => `${i + 1}. ${formatHotelBrief(r.hotel)}`).join("\n")}`;
        }
        return `I couldn't find any hotels in that location. We have hotels in: ${[...new Set(hotels.map((h) => h.city))].join(", ")}`;
      }

      return `📍 Hotels in **${cityHotels[0]!.city}**:\n\n${cityHotels.map((h, i) => `${i + 1}. ${formatHotelDetailed(h)}`).join("\n\n")}\n\nWould you like to book one of these, or need more info?`;
    }

    case "recommend": {
      const topRated = [...hotels]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

      return `🌟 Here are our top-rated recommendations:\n\n${topRated.map((h, i) => `${i + 1}. ${formatHotelBrief(h)}`).join("\n")}\n\nThese are our guests' favorites! Want details on any specific hotel?`;
    }

    case "compare": {
      // Find mentioned hotels
      const mentioned = hotels.filter((h) =>
        userMessage.toLowerCase().includes(h.name.toLowerCase()),
      );

      if (mentioned.length >= 2) {
        return `📊 **Comparison:**\n\n${mentioned.map((h) => formatHotelDetailed(h)).join("\n\n---\n\n")}\n\n**Price difference:** $${Math.abs(mentioned[0]!.price - mentioned[1]!.price)}/night\n**Rating difference:** ${Math.abs(mentioned[0]!.rating - mentioned[1]!.rating).toFixed(1)} stars`;
      }

      // Default: compare cheapest vs most expensive
      const cheapest = [...hotels].sort((a, b) => a.price - b.price)[0]!;
      const priciest = [...hotels].sort((a, b) => b.price - a.price)[0]!;

      return `📊 **Best Value vs Premium:**\n\n🏷️ Most Affordable:\n${formatHotelDetailed(cheapest)}\n\n💎 Most Premium:\n${formatHotelDetailed(priciest)}\n\nTell me specific hotel names to compare, or ask about a city!`;
    }

    case "info": {
      const avgPrice = Math.round(
        hotels.reduce((s, h) => s + h.price, 0) / hotels.length,
      );
      const cities = [...new Set(hotels.map((h) => h.city))];

      return `📊 **Hotel Portfolio Overview:**\n\n• **${hotels.length}** hotels across **${cities.length}** cities\n• Average price: **$${avgPrice}/night**\n• Price range: **$${Math.min(...hotels.map((h) => h.price))}** — **$${Math.max(...hotels.map((h) => h.price))}/night**\n• Average rating: **${(hotels.reduce((s, h) => s + h.rating, 0) / hotels.length).toFixed(1)}/5** ⭐\n\n🌍 Destinations: ${cities.join(", ")}\n\nAsk me about any city or type of hotel!`;
    }

    default: {
      // Fallback: use relevance scoring
      const scored = hotels
        .map((h) => ({ hotel: h, score: computeRelevance(userMessage, h) }))
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      if (scored.length > 0) {
        return `Based on your query, here's what I found:\n\n${scored.map((r, i) => `${i + 1}. ${formatHotelDetailed(r.hotel)}`).join("\n\n")}\n\nIs this what you were looking for? Feel free to ask about specific cities, budgets, or hotel features!`;
      }

      return `I'm not sure what you're looking for. Here are some things I can help with:\n\n• 🔍 Search: "Hotels in Paris"\n• 💰 Budget: "Cheap hotels under $150"\n• ✨ Luxury: "Best luxury hotels"\n• 📊 Compare: "Compare hotels"\n• 🌟 Recommend: "What do you recommend?"\n• ℹ️ Info: "How many hotels do you have?"\n\nTry asking one of these!`;
    }
  }
}
