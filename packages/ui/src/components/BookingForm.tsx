"use client";

import type { Hotel } from "@repo/types";
import { useState } from "react";

interface BookingFormProps {
  hotel: Hotel;
  checkIn: string;
  checkOut: string;
  guests: string;
}

export default function BookingForm({
  hotel,
  checkIn,
  checkOut,
  guests,
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 1;
  const totalPrice = hotel.price * nights;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setConfirmed(true);
  }

  if (confirmed) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-green-800 mb-2">
          Booking Confirmed!
        </h2>
        <p className="text-gray-700 mb-1">
          Thank you, <span className="font-semibold">{name}</span>!
        </p>
        <p className="text-gray-600 mb-4">
          A confirmation has been sent to{" "}
          <span className="font-semibold">{email}</span>.
        </p>
        <div className="bg-white rounded-lg p-4 inline-block text-left shadow-sm">
          <p className="text-sm text-gray-500">Hotel</p>
          <p className="font-semibold text-gray-900">{hotel.name}</p>
          <p className="text-sm text-gray-500 mt-2">Dates</p>
          <p className="text-gray-900">
            {checkIn} → {checkOut}
          </p>
          <p className="text-sm text-gray-500 mt-2">Guests</p>
          <p className="text-gray-900">{guests}</p>
          <p className="text-sm text-gray-500 mt-2">Total</p>
          <p className="text-xl font-bold text-blue-600">${totalPrice}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Complete Your Booking
      </h2>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Check-in</span>
          <span className="font-medium text-gray-900">{checkIn || "—"}</span>
        </div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Check-out</span>
          <span className="font-medium text-gray-900">{checkOut || "—"}</span>
        </div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">Guests</span>
          <span className="font-medium text-gray-900">{guests}</span>
        </div>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">
            {nights} {nights === 1 ? "night" : "nights"} × ${hotel.price}
          </span>
          <span className="font-bold text-lg text-blue-600">${totalPrice}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Full Name
          </label>
          <input
            id="name"
            type="text"
            required
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 text-lg font-semibold text-white hover:bg-blue-700 transition"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
