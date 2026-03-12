import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logo}>
            LuxeWay<span className="text-gold">.</span>
          </Link>
          <p className={styles.desc}>
            Your Gateway to Malaysian Hospitality. Premium airport transfers and curated city tours featuring the finest fleet in Kuala Lumpur.
          </p>
          <div className={styles.socials}>
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
          </div>
        </div>

        <div className={styles.linkCol}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/tours">City Tours</Link></li>
            <li><Link href="/transfers">Airport Transfers</Link></li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h3>Services</h3>
          <ul>
            <li><Link href="/transfers">KLIA Meet & Greet</Link></li>
            <li><Link href="/transfers">Corporate Travel</Link></li>
            <li><Link href="/tours">KL Icons Tour</Link></li>
            <li><Link href="/tours">Heritage Excursions</Link></li>
          </ul>
        </div>

        <div className={styles.contactCol}>
          <h3>Contact Us</h3>
          <ul>
            <li>
              <MapPin size={18} className="text-gold" />
              <span>Level 42, KLCC, Kuala Lumpur, Malaysia</span>
            </li>
            <li>
              <Phone size={18} className="text-gold" />
              <span>+60 3-1234 5678</span>
            </li>
            <li>
              <Mail size={18} className="text-gold" />
              <span>reservations@luxeway.my</span>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} LuxeWay Malaysia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
