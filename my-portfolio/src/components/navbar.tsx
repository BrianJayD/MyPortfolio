import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      className="w-full flex items-center justify-between px-8"
      style={{ backgroundColor: "#292929", height: "64px", fontFamily: "'Barlow', sans-serif" }}
    >
      {/* Name / Logo */}
      <p className="text-white text-2xl font-bold tracking-wide">
        Brian <span style={{ color: "#f0a500" }}>Domingo</span>
      </p>

      {/* Nav Links */}
      <div className="flex gap-1">
        <Link
          href="/about"
          className="text-gray-400 hover:text-white text-sm font-semibold uppercase tracking-widest px-4 py-2 border-b-2 border-transparent hover:border-amber-400 transition-all"
        >
          About
        </Link>

        <Link
          href="/projects"
          className="text-gray-400 hover:text-white text-sm font-semibold uppercase tracking-widest px-4 py-2 border-b-2 border-transparent hover:border-amber-400 transition-all"
        >
          Projects
        </Link>

        <Link
          href="/skills"
          className="text-gray-400 hover:text-white text-sm font-semibold uppercase tracking-widest px-4 py-2 border-b-2 border-transparent hover:border-amber-400 transition-all"
        >
          Skills
        </Link>
      </div>

      {/* CTA Button */}
      <Link
        href="#contact"
        className="bg-amber-400 text-black text-sm font-bold uppercase tracking-widest px-5 py-2 hover:bg-yellow-300 transition-all"
      >
        Contact
      </Link>
    </nav>
  );
}