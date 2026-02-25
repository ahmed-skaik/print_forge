import "./globals.css";
import { Albert_Sans, Montserrat_Alternates } from "next/font/google";
import Image from "next/image";
import PrintforgeLogo from "@/public/images/printforge-logo.png";
import PrintforgeLogoMobile from "@/public/images/printforge-logo-mobile.png";
import Link from "next/link";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${albertSans.className} ${montserratAlternates.variable}`}
      >
        <header className="w-full bg-white">
          <nav className="flex justify-between px-6 py-4">
            <div className="relative">
              <Link href="/">
                {/* Desktop logo */}
                <Image
                  src={PrintforgeLogo}
                  alt="PrintForge Logo"
                  className="w-[200px] h-auto hidden md:block"
                />
                {/* Mobile logo */}
                <Image
                  src={PrintforgeLogoMobile}
                  alt="PrintForge Logo"
                  className="w-[40px] h-auto block md:hidden"
                />
              </Link>
            </div>
            <ul className="flex items-center gap-2.5">
              <ul className="flex items-center gap-2.5">
                <li className="text-sm uppercase cursor-pointer">
                  <Link href="/3d-models">3D Models</Link>
                </li>
                <li className="text-sm uppercase cursor-pointer">
                  <Link href="/about">About</Link>
                </li>
              </ul>
            </ul>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
