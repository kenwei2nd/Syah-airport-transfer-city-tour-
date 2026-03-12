import Image from "next/image";
import { CheckCircle2, Award, CalendarClock, Users } from "lucide-react";
import styles from "./page.module.css";
import sharedStyles from "../page.module.css";

export const metadata = {
  title: "About Us | LuxeWay Malaysia",
  description: "Learn about LuxeWay Malaysia's 15+ years of providing unrivaled luxury transportation and guided tours in Kuala Lumpur.",
};

export default function About() {
  return (
    <div className={styles.aboutPage}>
      {/* Page Header */}
      <section className={styles.headerHero}>
        <div className="container">
          <h1 className={styles.pageTitle}>About LuxeWay</h1>
          <p className={styles.pageSubtitle}>
            15 Years of Unrivaled Hospitality in Malaysia
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutContent}>
              <h2 className="text-gold" style={{ marginBottom: "1rem" }}>Our Heritage & Mission</h2>
              <p className={styles.leadText}>
                Founded in 2011, LuxeWay began with a simple vision: to elevate the standard of private transportation in Malaysia.
              </p>
              <p style={{ marginBottom: "1.5rem", color: "#4a5568", lineHeight: "1.8" }}>
                What started as a single luxury sedan serving KLIA has grown into Kuala Lumpur&apos;s premier fleet of Mercedes S-Class and Toyota Vellfire MPVs. Our mission is unwavering—to provide discrete, safe, and utterly luxurious journeys for discerning travelers, corporate executives, and dignitaries.
              </p>
              <ul className={styles.missionList}>
                <li><CheckCircle2 className="text-gold" size={20} /> Uncompromising Safety Standards</li>
                <li><CheckCircle2 className="text-gold" size={20} /> Absolute Discretion & Privacy</li>
                <li><CheckCircle2 className="text-gold" size={20} /> Impeccable Punctuality</li>
              </ul>
            </div>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <CalendarClock size={40} className="text-teal" />
                <h3>15+</h3>
                <p>Years Experience</p>
              </div>
              <div className={styles.statCard}>
                <Users size={40} className="text-teal" />
                <h3>50k+</h3>
                <p>Happy Clients</p>
              </div>
              <div className={styles.statCard}>
                <Award size={40} className="text-teal" />
                <h3>#1</h3>
                <p>Rated in KL</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chauffeurs Section */}
      <section className={`section ${styles.teamSection}`}>
        <div className="container">
          <div className={sharedStyles.sectionHeader} style={{ color: "white" }}>
            <h2 style={{ color: "white" }}>Meet Our Professionals</h2>
            <div className={sharedStyles.divider}></div>
            <p style={{ color: "#cbd5e0" }}>The heart of LuxeWay—our highly vetted and experienced chauffeurs.</p>
          </div>

          <div className={styles.teamGrid}>
            <div className={styles.teamCard}>
              <div className={styles.teamImageWrapper}>
                <Image
                  src="/assets/luxeway_malaysian_driver_1773303215079.png"
                  alt="Senior Chauffeur"
                  fill
                  className={styles.teamImage}
                />
              </div>
              <div className={styles.teamInfo}>
                <h3 className="text-gold">Ahmad Tariq</h3>
                <p className={styles.role}>Head of Chauffeur Services</p>
                <p className={styles.bio}>With over a decade of executive transport experience, Ahmad ensures every journey is flawless.</p>
              </div>
            </div>
            
            <div className={styles.teamCard}>
              <div className={styles.teamEmptyState}>
                <h3 className="text-gold">Our Complete Team</h3>
                <p className={styles.bio}>All our 40+ chauffeurs are trained in defensive driving, multi-lingual, and experts in navigating Kuala Lumpur.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
