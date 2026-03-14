import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hotel Booking",
  description: "Find and book your perfect hotel stay",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <a href="/" className="text-xl font-bold text-blue-600">
              🏨 Hotel Booking
            </a>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
