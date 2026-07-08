"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavbarMobileToggle() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <button
        className={styles.hamburger}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        <span className={`${styles.bar} ${isOpen ? styles.barOpen : ""}`} />
        <span className={`${styles.bar} ${isOpen ? styles.barOpen : ""}`} />
        <span className={`${styles.bar} ${isOpen ? styles.barOpen : ""}`} />
      </button>
      <div
        className={`${styles.navWrapper} ${isOpen ? styles.navOpen : ""}`}
        onClick={() => setIsOpen(false)}
      >
        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${
                      active ? styles.navLinkActive : ""
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link href="/contact" className={`btn btnSignal ${styles.cta}`}>
          Start a project
        </Link>
      </div>
    </>
  );
}
