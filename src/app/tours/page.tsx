import Image from "next/image";
import Link from "next/link";
import { Clock, Users, MapPin, Check } from "lucide-react";
import styles from "./page.module.css";
import sharedStyles from "../page.module.css";

export const metadata = {
  title: "City Tours | LuxeWay Malaysia",
  description: "Explore Kuala Lumpur and beyond with LuxeWay's premium curated tours. Visit the Petronas Twin Towers, Batu Caves, and historical Melaka in luxury.",
};

const tours = [
  {
    id: "kl-icons",
    title: "The KL Icons Tour",
    image: "/assets/luxeway_klcc_tour_card_1773303254123_1773303232636.png",
    duration: "Half Day (4 Hours)",
    groupSize: "Up to 4 Pax",
    location: "Kuala Lumpur City Centre",
    description: "Experience the majesty of Malaysia's capital. This curated journey takes you to the architectural marvels of the Petronas Twin Towers, the soaring KL Tower, and the historic Sultan Abdul Samad Building at Merdeka Square.",
    inclusions: [
      "Luxury Toyota Vellfire transport",
      "Professional English-speaking chauffeur-guide",
      "Bottled water and cold towels",
      "Hotel pick-up and drop-off"
    ]
  },
  {
    id: "heritage-path",
    title: "Heritage & Spiritual Path",
    image: "/assets/luxeway_vellfire_fleet_1773303251277.png",
    duration: "Half Day (5 Hours)",
    groupSize: "Up to 4 Pax",
    location: "Batu Caves & Surrounds",
    description: "A journey through Malaysia's rich cultural tapestry. Marvel at the limestone hills of Batu Caves, visit the ornate Thean Hou Temple, and explore the vibrant streets of Little India and Chinatown.",
    inclusions: [
      "Luxury Toyota Vellfire transport",
      "Professional English-speaking chauffeur-guide",
      "Bottled water and cold towels",
      "Hotel pick-up and drop-off"
    ]
  },
  {
    id: "melaka-unesco",
    title: "UNESCO Heritage Voyage",
    image: "/assets/luxeway_hero_kl_night_1773303198064.png", /* Reusing hero for demo purposes as standalone image wasn't generated */
    duration: "Full Day (8 Hours)",
    groupSize: "Up to 4 Pax",
    location: "Melaka Historic City",
    description: "Step back in time with a full-day excursion to the historic state of Melaka. Discover the remnants of Portuguese, Dutch, and British rule, stroll along Jonker Street, and cruise the Melaka River.",
    inclusions: [
      "Luxury Mercedes S-Class transport",
      "Professional English-speaking chauffeur-guide",
      "Premium refreshments on board",
      "Hotel pick-up and drop-off"
    ]
  }
];

export default function Tours() {
  return (
    <div className={styles.toursPage}>
      {/* Page Header */}
      <section className={styles.headerHero}>
        <div className="container">
          <h1 className={styles.pageTitle}>Curated City Tours</h1>
          <p className={styles.pageSubtitle}>
            Discover the vibrant soul of Malaysia from the unparalleled comfort of a LuxeWay vehicle.
          </p>
        </div>
      </section>

      {/* Tour Listings */}
      <section className="section">
        <div className="container">
          <div className={styles.toursWrapper}>
            {tours.map((tour, index) => (
              <div key={tour.id} className={`${styles.tourCard} ${index % 2 !== 0 ? styles.tourCardReverse : ''}`}>
                <div className={styles.tourImageContainer}>
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    className={styles.tourImage}
                  />
                </div>
                
                <div className={styles.tourContent}>
                  <h2 className={styles.tourTitle}>{tour.title}</h2>
                  
                  <div className={styles.tourMeta}>
                    <span className={styles.metaBadge}><Clock size={16} className="text-gold" /> {tour.duration}</span>
                    <span className={styles.metaBadge}><Users size={16} className="text-gold" /> {tour.groupSize}</span>
                    <span className={styles.metaBadge}><MapPin size={16} className="text-gold" /> {tour.location}</span>
                  </div>
                  
                  <p className={styles.tourDescription}>{tour.description}</p>
                  
                  <div className={styles.inclusionsBox}>
                    <h4 className="text-gold" style={{ marginBottom: "0.5rem" }}>What&apos;s Included</h4>
                    <ul className={styles.inclusionList}>
                      {tour.inclusions.map((item, i) => (
                        <li key={i}><Check size={16} className="text-teal" /> {item}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div style={{ marginTop: "2rem" }}>
                    <Link href={`/tours#book-${tour.id}`} className="btn-primary">
                      Book This Tour
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Itinerary CTA */}
      <section className={`section ${styles.customItinerary}`}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2>Design Your Own Journey</h2>
          <div className={sharedStyles.divider}></div>
          <p style={{ maxWidth: "600px", margin: "0 auto 2rem", lineHeight: "1.6" }}>
            Don&apos;t see exactly what you&apos;re looking for? Our travel concierge can craft a bespoke itinerary tailored perfectly to your interests and schedule.
          </p>
          <Link href="/contact" className="btn-outline">
            Contact Our Concierge
          </Link>
        </div>
      </section>
    </div>
  );
}
