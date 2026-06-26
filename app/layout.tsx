import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sapehive | Client Meets With Creator",
  description:
    "Sapehive connects clients with photographers, videographers, cameramen, and video editors across India.",
  keywords: [
    "Sapehive",
    "photographers",
    "videographers",
    "cameramen",
    "video editors",
    "creator marketplace",
    "India"
  ],
  openGraph: {
    title: "Sapehive | Client Meets With Creator",
    description:
      "Find trusted creative professionals or grow your creator career with Sapehive.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
