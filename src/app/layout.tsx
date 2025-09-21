import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LifeCraft",
  description: "Твоя рутина — твой игровой мир. Покори его!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={""}>{children}</body>
    </html>
  );
}
