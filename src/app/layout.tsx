import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "@/ui/providers/QueryProvider";

export const metadata: Metadata = {
  title: "Kitsu",
  description: "Anime discovery app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
