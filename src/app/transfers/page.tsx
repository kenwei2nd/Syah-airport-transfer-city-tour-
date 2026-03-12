"use client";

import Image from "next/image";
import { PlaneLanding, PlaneTakeoff, Luggage, Users } from "lucide-react";
import styles from "./page.module.css";
import sharedStyles from "../page.module.css";

const fleet = [
  {
    id: "vellfire",
    name: "Toyota Vellfire / Alphard",
    image: "/assets/luxeway_vellfire_fleet_1773303251277.png",
    class: "Luxury MPV",
    passengers: "Up to 6",
    luggage: "4 Large Suitcases",
    description: "The gold standard for luxury group and family travel in Malaysia. Features reclining captain seats, dual-zone climate control, and unmatched cabin space."
  },
  {
    id: "s-class",
    name: "Mercedes-Benz S-Class",
    image: "/assets/luxeway_mercedes_s_class_fleet_1773302831169.png",
    class: "Executive Sedan",
    passengers: "Up to 3",
    luggage: "2 Large Suitcases",
    description: "The ultimate expression of executive luxury. Perfect for corporate travelers and dignitaries seeking privacy, supreme comfort, and prestige."
  }
];

export default function Transfers() {
  return (
    <div className={styles.transfersPage}>
      {/* Page Header */}
      <section className={styles.headerHero}>
        <div className="container">
          <span className={styles.badge}>KLIA • KLIA2 • Subang Airport</span>
          <h1 className={styles.pageTitle}>Premium Airport Transfers</h1>
          <p className={styles.pageSubtitle}>
            Seamless, punctual, and luxurious journeys from the tarmac to your destination in Kuala Lumpur.
          </p>
        </div>
      </section>

      {/* Booking Widget (Demo) */}
      <section className={styles.bookingSection}>
        <div className="container">
          <div className={styles.bookingCard}>
            <div className={styles.bookingTabs}>
              <button className={`${styles.tab} ${styles.activeTab}`}><PlaneLanding size={20} /> Airport Pick-up</button>
              <button className={styles.tab}><PlaneTakeoff size={20} /> Airport Drop-off</button>
            </div>
            
            <form className={styles.bookingForm} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formGroup}>
                <label>Pickup Location</label>
                <select className={styles.input}>
                  <option>KLIA (Terminal 1)</option>
                  <option>KLIA2 (Terminal 2)</option>
                  <option>Subang Airport (SZB)</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Drop-off Location</label>
                <input type="text" className={styles.input} placeholder="Hotel name or address in KL" />
              </div>
              <div className={styles.formGroup}>
                <label>Date & Time</label>
                <input type="datetime-local" className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Vehicle Class</label>
                <select className={styles.input}>
                  <option>Luxury MPV (Toyota Vellfire)</option>
                  <option>Executive Sedan (Mercedes S-Class)</option>
                </select>
              </div>
              
              <button className={`btn-primary ${styles.submitBtn}`}>
                Check Availability & Price
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* The Meet & Greet Process */}
      <section className="section bg-light">
        <div className="container">
          <div className={sharedStyles.sectionHeader}>
            <h2>The LuxeWay Meet & Greet</h2>
            <div className={sharedStyles.divider}></div>
            <p>Your journey begins the moment you step off the plane.</p>
          </div>

          <div className={styles.processGrid}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>1</div>
              <h3>Flight Tracking</h3>
              <p>We monitor your flight status in real-time. Whether you arrive early or face delays, your chauffeur will be perfectly timed.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>2</div>
              <h3>Personal Welcome</h3>
              <p>Your chauffeur will wait at the designated arrivals hall holding a personalized iPad sign with your name or corporate logo.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>3</div>
              <h3>Luggage Assistance</h3>
              <p>Sit back and relax while our chauffeur handles your baggage entirely, escorting you swiftly to the VIP parking zone.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <section className="section">
        <div className="container">
          <div className={sharedStyles.sectionHeader}>
            <h2>Our Luxury Fleet</h2>
            <div className={sharedStyles.divider}></div>
            <p>Meticulously maintained and fully equipped for your comfort.</p>
          </div>

          <div className={styles.fleetGrid}>
            {fleet.map((vehicle) => (
              <div key={vehicle.id} className={styles.fleetCard}>
                <div className={styles.fleetImageWrapper}>
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    className={styles.fleetImage}
                  />
                  <span className={styles.fleetClassBadge}>{vehicle.class}</span>
                </div>
                <div className={styles.fleetContent}>
                  <h3>{vehicle.name}</h3>
                  <div className={styles.fleetSpecs}>
                    <span><Users size={16} className="text-gold" /> {vehicle.passengers}</span>
                    <span><Luggage size={16} className="text-gold" /> {vehicle.luggage}</span>
                  </div>
                  <p>{vehicle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
