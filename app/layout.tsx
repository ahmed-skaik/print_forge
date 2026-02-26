import "./globals.css";
import type { RootLayoutProps } from "@/app/types";
import { Albert_Sans, Montserrat_Alternates } from "next/font/google";
import Navbar from "./components/Navbar";

//Note that you can't put it before the return of the RootLayout function as we used to do in react
const albertSans = Albert_Sans({
  subsets: ["latin"],
  display: "swap",
});

//This font isn't a variable size font , so i need to spacefy the font weights
const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat-alternates",
});

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${albertSans.className} ${montserratAlternates.variable}`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
