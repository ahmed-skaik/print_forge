import Image from "next/image";
import PrintforgeLogo from "@/public/images/printforge-logo.png";
import PrintforgeLogoMobile from "@/public/images/printforge-logo-mobile.png";
import Link from "next/link";

export default function Navbar() {
  return (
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
  );
}
