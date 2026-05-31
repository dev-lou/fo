import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suarez Food Hub",
  description: "Experience the Best Siomai in Town",
  icons: {
    icon: "/assets/sushi.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
