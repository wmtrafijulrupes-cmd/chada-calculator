
import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/baloo-da-2/bengali.css";


export const metadata: Metadata = {
  title: "চাঁদা ক্যালকুলেটর",
  description: "প্রিয় অভিভাবক, আপনার সন্তানের চাঁদা হিসাব করুন সহজেই।",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body className="font-baloo-da-2 bg-gray-50 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
