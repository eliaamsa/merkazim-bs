import type { Metadata } from "next";
import "./globals.css";
import MainLayout from "@/components/layout/MainLayout";

export const metadata: Metadata = {
  title: "מרכזים קהילתיים בית שאן",
  description: "הבית לכל תושבי בית שאן. מקום אחד לכל הפעילויות, החוגים והאירועים בקהילה שלנו.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased">
      <body className="min-h-full">
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  );
}
