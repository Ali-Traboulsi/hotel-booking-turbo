export interface Hotel {
  id: number;
  name: string;
  city: string;
  rating: number;
  price: number;
  image: string;
  description: string;
}

export interface SearchParams {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export interface BookingDetails {
  hotelId: number;
  name: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}
