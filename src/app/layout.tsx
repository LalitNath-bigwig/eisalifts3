import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "EISA Lifts | Passenger, Home, Hospital & Goods Lifts in India",
  description:
    "EISA Lifts designs, manufactures and installs passenger, home, hospital, MRL and goods lifts in Noida, India. IS and EN81 safety, VVVF drives and single-wire technology.",
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} antialiased`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
