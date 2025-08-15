import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.svg";

const NAV_ITEMS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <nav className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <Image src={logo} alt="Logo" className="h-6 w-auto" />
          </a>
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-gray-900 transition-colors">{item.label}</a>
              </li>
            ))}
            <li>
              <Link href="/cv.pdf" className="rounded-md bg-gray-900 text-white px-3 py-1.5 hover:bg-black" prefetch={false}>
                Download CV
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
