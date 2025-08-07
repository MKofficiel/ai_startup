import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Boost Your Rankings with AI | Smart SEO Tools",
  description:
    "Harness the power of AI to make search engine optimization intuitive and effective for all skill levels. Elevate your site's visibility effortlessly with user-friendly SEO tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${inter.className} bg-[#020103] text-white  `}>
        {children}
      </body>
    </html>
  );
}
