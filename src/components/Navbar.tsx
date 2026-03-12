"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "City Tours", path: "/tours" },
    { name: "Airport Transfers", path: "/transfers" },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          LuxeWay<span className="text-gold">.</span>
        </Link>

        {/* Desktop Nav */}
        <ul className={styles.desktopNav}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.path}
                className={`${styles.navLink} ${
                  pathname === link.path ? styles.active : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/transfers" className="btn-primary">
              Book Now
            </Link>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className={styles.mobileNav}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className={`${styles.mobileNavLink} ${
                    pathname === link.path ? styles.active : ""
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/transfers"
                className="btn-primary"
                onClick={() => setIsOpen(false)}
                style={{ width: "100%", marginTop: "1rem" }}
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
