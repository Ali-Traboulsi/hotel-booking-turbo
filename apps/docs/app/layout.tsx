import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Hotel Booking — Docs",
  description: "Documentation for the Hotel Booking monorepo",
};

const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/architecture", label: "Architecture" },
  { href: "/api", label: "API Reference" },
  { href: "/components", label: "Components" },
  { href: "/ai-concierge", label: "AI Concierge" },
  { href: "/deployment", label: "Deployment" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="layout">
          <aside className="sidebar">
            <a href="/" className="logo">
              📖 Hotel Booking Docs
            </a>
            <nav>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="sidebar-footer">
              <a
                href="https://hotel-bookin-two.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="live-link"
              >
                🌐 Live App →
              </a>
            </div>
          </aside>
          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  );
}
