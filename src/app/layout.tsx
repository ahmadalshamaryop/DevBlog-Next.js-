import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/footer/footer";
import Nav from "@/components/nav/nav";

export const metadata: Metadata = {
  title: "devblog",
  description: "A small blog.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
