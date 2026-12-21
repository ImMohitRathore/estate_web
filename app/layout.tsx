import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://estatestars.in"),
  title: "ESTATE STARS – RERA-Registered Real Estate Consultancy in Pune & Mumbai",
  description:
    "ESTATE STARS is a RERA-registered real estate consultancy & advisory firm. Verified plots, homes, commercial and industrial spaces to rent, buy or invest across Pune & Mumbai.",
  icons: { icon: "/media/logo-es-dark.png" },
  openGraph: {
    title: "ESTATE STARS – Real Estate Experts",
    description: "Verified properties, expert advice and seamless execution across Pune & Mumbai.",
    url: "https://estatestars.in",
    siteName: "ESTATE STARS",
    images: ["/media/drone2-poster.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0E1116" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400&family=Outfit:wght@500&family=Cormorant+Garamond:ital,wght@1,400;1,500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
