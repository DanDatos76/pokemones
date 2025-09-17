"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/pokemon", label: "Poke-Galería" },
    { href: "/estadisticas", label: "Estadísticas" },
    { href: "/favoritos", label: "Favoritos" },
   
  ];

  return (
    <aside className="w-64 bg-yellow-900 text-white flex flex-col h-screen fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2 border-b border-gray-700">
        <Image src="/22.png" alt="Logo" width={70} height={70} />
        <span className="text-xl font-bold">POKE-PANEL</span>
      </div>

      {/* Navegación */}
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block px-4 py-2 rounded-lg ${
              pathname === link.href
                ? "bg-red-600 font-semibold"
                : "hover:bg-gray-700"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
