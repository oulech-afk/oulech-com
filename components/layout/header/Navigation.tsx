"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Accueil", exact: true },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "À propos" },
  { href: "/publications", label: "Publications" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string, exact = false) {
  if (exact) {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation principale"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "28px",
      }}
    >
      {links.map((link) => {
        const active = isActive(pathname, link.href, link.exact);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            style={{
              fontSize: "15px",
              fontWeight: active ? 600 : 500,
              color: active ? "#EA6A12" : "#444",
              textDecoration: "none",
              whiteSpace: "nowrap",
              transition: "all .2s",
            }}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
