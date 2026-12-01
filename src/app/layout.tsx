import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Topbar } from "@/components/layout/Topbar";
import { Footer } from "@/components/layout/Footer";
import { CursorGradient } from "@/components/layout/CursorGradient";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Furvel — Novel Discovery Platform",
  description:
    "Furvel is a modern platform to discover, search, and explore novels across genres.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="bg-furvel-pattern font-sans relative flex min-h-screen flex-col text-[#252525]">
        <CursorGradient />
        <AuthProvider>
          <Topbar />
          <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 pt-8 sm:px-6 sm:pt-10">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}