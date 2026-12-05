import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaKidz Platform POC",
  description: "Isolated technical proof of concept for the NovaKidz platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
