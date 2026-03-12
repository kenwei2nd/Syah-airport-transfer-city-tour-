import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { Star, ShieldCheck, Clock } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroImageWrapper}>
          <Image
            src="/assets/luxeway_hero_kl_night_1773303198064.png"
            alt="LuxeWay Malaysia KL Night"
            fill
            priority
            className={styles.bgImage}
          />
          <div className={styles.heroOverlay}></div>
        </div>

        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <span className={styles.badge}>Premium Travel & Tours in Malaysia</span>
            <h1 className={styles.title}>
              Your Gateway to <br />
              <span className="text-gold">Malaysian Hospitality</span>
            </h1>
            <p className={styles.subtitle}>
              Experience the pinnacle of luxury with our premium airport transfers and curated city tours. Featuring the finest fleet of Mercedes S-Class and Toyota Vellfire in Kuala Lumpur.
            </p>
            <div className={styles.heroActions}>
              <Link href="/transfers" className="btn-primary">
                Book a Transfer
              </Link>
              <Link href="/tours" className="btn-outline">
                Explore City Tours
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Teaser */}
      <section className="section bg-light">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Why Choose LuxeWay?</h2>
            <div className={styles.divider}></div>
            <p>Elevating your travel experience with uncompromising standards.</p>
          </div>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <ShieldCheck size={32} className="text-gold" />
              </div>
              <h3>Safety & Discretion</h3>
              <p>Our vetted, professional chauffeurs ensure a secure and private journey, prioritizing your comfort above all.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <Star size={32} className="text-gold" />
              </div>
              <h3>Premium Fleet</h3>
              <p>Travel in style with our meticulously maintained fleet of Toyota Vellfire, Alphard, and Mercedes S-Class.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <Clock size={32} className="text-gold" />
              </div>
              <h3>Punctuality Guaranteed</h3>
              <p>Real-time flight tracking at KLIA ensures we are always there right on time, whether you are early or delayed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Discover Malaysia</h2>
            <div className={styles.divider}></div>
            <p>Curated experiences that showcase the best of Kuala Lumpur and beyond.</p>
          </div>

          <div className={styles.toursGrid}>
            <div className={styles.tourCard}>
              <div className={styles.tourImageWrapper}>
                <Image
                  src="/assets/luxeway_klcc_tour_card_1773303254123_1773303232636.png"
                  alt="KL Icons Tour"
                  fill
                  className={styles.tourImage}
                />
              </div>
              <div className={styles.tourContent}>
                <h3>The KL Icons Tour</h3>
                <p>Experience the majesty of the Petronas Twin Towers, KL Tower, and the historic Merdeka Square from the comfort of our luxury vehicles.</p>
                <Link href="/tours" className="text-gold font-bold">Explore Tour &rarr;</Link>
              </div>
            </div>

            <div className={styles.tourCard}>
              <div className={styles.tourImageWrapper}>
                <Image
                  src="/assets/luxeway_vellfire_fleet_1773303251277.png"
                  alt="Heritage & Spiritual Path Tour"
                  fill
                  className={styles.tourImage}
                />
              </div>
              <div className={styles.tourContent}>
                <h3>Heritage &amp; Spiritual Path</h3>
                <p>A journey through Malaysia&apos;s rich culture, featuring the breathtaking Batu Caves and the majestic Thean Hou Temple.</p>
                <Link href="/tours" className="text-gold font-bold">Explore Tour &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Ready to Experience LuxeWay?</h2>
            <p>Book your premium airport transfer or curated city tour today and travel with unparalleled elegance.</p>
            <div className={styles.heroActions} style={{ justifyContent: "center", marginTop: "2rem" }}>
              <Link href="/transfers" className="btn-primary">
                Book KLIA Transfer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
