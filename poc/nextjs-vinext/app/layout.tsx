import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaKidz — Learn, Play, Grow",
  description: "A family-centred learning world for curious little minds.",
};

const syncDocumentLocale = `(() => {
  const match = window.location.pathname.match(/^\\/(en|ar|id)(?:\\/|$)/);
  const locale = match ? match[1] : "en";
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: syncDocumentLocale }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
