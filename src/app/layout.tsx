import type { Metadata } from "next";
import localFont from 'next/font/local';
// @ts-ignore
import "./globals.css";
import QueryProvider from "@/components/QueryProvider";

const satoshiVariable = localFont({
  src: "../../public/fonts/Satoshi-Variable.ttf",
  variable: "--font-satoshi-variable",
  weight: "300 900",
  display: "swap",
});

const malkingRegular = localFont({
  src: "../../public/fonts/Malking.ttf",
  variable: "--font-malking-regular",
  weight: "600",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Data Sorcerers",
  description: "Data Sorcerers Landing Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${satoshiVariable.variable} ${malkingRegular.variable}`}
      >
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
