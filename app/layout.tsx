
import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/baloo-da-2/bengali.css";


export const metadata: Metadata = {
  title: "দেশনেতার চাঁদা ক্যালকুলেটর",
  description: "বাংলাদেশের রাজনৈতিক সংস্কৃতির জন্য নির্মিত উপহাসমূলক চাঁদা হিসাব টুল! টেম্পু স্ট্যান্ড, বাজার, ফুটপাথ, দোকান, লঞ্চঘাট ইত্যাদির জন্য।",
  openGraph: {
    title: "দেশনেতার চাঁদা ক্যালকুলেটর",
    description: "বাংলাদেশের রাজনৈতিক সংস্কৃতির জন্য নির্মিত উপহাসমূলক চাঁদা হিসাব টুল! টেম্পু স্ট্যান্ড, বাজার, ফুটপাথ, দোকান, লঞ্চঘাট ইত্যাদির জন্য।",
    url: "https://chada-calculator.example.com",
    siteName: "দেশনেতার চাঁদা ক্যালকুলেটর",
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "দেশনেতার চাঁদা ক্যালকুলেটর",
    description: "বাংলাদেশের রাজনৈতিক সংস্কৃতির জন্য নির্মিত উপহাসমূলক চাঁদা হিসাব টুল!",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f472b6" />
        <meta name="description" content="বাংলাদেশের রাজনৈতিক সংস্কৃতির জন্য নির্মিত উপহাসমূলক চাঁদা হিসাব টুল!" />
        <title>দেশনেতার চাঁদা ক্যালকুলেটর</title>
      </head>
      <body className="font-baloo-da-2 bg-gradient-to-br from-yellow-100 via-pink-100 to-indigo-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
