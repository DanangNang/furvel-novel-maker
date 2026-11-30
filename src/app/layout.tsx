import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Topbar } from "@/components/layout/Topbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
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
    <html lang="en" className={inter.className}>
      <body className="bg-furvel-pattern flex min-h-screen flex-col text-[#252525]">
        <AuthProvider>
          <Topbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 sm:px-6 sm:pt-10">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}