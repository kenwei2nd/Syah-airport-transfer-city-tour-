"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import styles from "./page.module.css";
import sharedStyles from "../page.module.css";

export default function Contact() {
  return (
    <div className={styles.contactPage}>
      <section className={styles.headerHero}>
        <div className="container">
          <h1 className={styles.pageTitle}>Contact Our Concierge</h1>
          <p className={styles.pageSubtitle}>
            Whether you need an immediate airport transfer or a fully bespoke week-long itinerary, our team is at your service 24/7.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.contactInfoWrapper}>
              <h2>Get In Touch</h2>
              <div className={sharedStyles.divider} style={{ margin: "1rem 0 2rem 0" }}></div>
              <p style={{ color: "#4a5568", marginBottom: "2.5rem", lineHeight: "1.6" }}>
                Our reservation specialists are available round-the-clock to assist with your bookings, itinerary planning, and special requests.
              </p>

              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}><MapPin size={24} className="text-gold" /></div>
                  <div>
                    <h3>Corporate Office</h3>
                    <p>Level 42, Petronas Twin Towers, KLCC, 50088 Kuala Lumpur, Malaysia</p>
                  </div>
                </div>
                
                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}><Phone size={24} className="text-gold" /></div>
                  <div>
                    <h3>24/7 Reservations Hotline</h3>
                    <p>+60 3-1234 5678 (Local)<br/>+60 12-345 6789 (WhatsApp / Global)</p>
                  </div>
                </div>
                
                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}><Mail size={24} className="text-gold" /></div>
                  <div>
                    <h3>Email</h3>
                    <p>reservations@luxeway.my<br/>concierge@luxeway.my</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.iconWrapper}><Clock size={24} className="text-gold" /></div>
                  <div>
                    <h3>Operating Hours</h3>
                    <p>Chauffeur Services: 24/7/365<br/>Office Hours: 9:00 AM - 6:00 PM (MYT)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.formWrapper}>
              <form className={styles.contactForm} onSubmit={(e) => e.preventDefault()}>
                <h3 style={{ marginBottom: "1.5rem", fontSize: "1.5rem", color: "var(--color-bg-dark)" }}>Send an Inquiry</h3>
                
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" className={styles.input} placeholder="Dato' John Doe" />
                </div>
                
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" className={styles.input} placeholder="john@example.com" />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Phone Number (with country code)</label>
                    <input type="tel" id="phone" className={styles.input} placeholder="+60 12 345 6789" />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="service">Service Required</label>
                  <select id="service" className={styles.input}>
                    <option>General Inquiry</option>
                    <option>Airport Transfer (KLIA/KLIA2/Subang)</option>
                    <option>City Tour / Day Trip</option>
                    <option>Corporate Fleet Booking</option>
                    <option>Bespoke Itinerary</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message / Special Requests</label>
                  <textarea id="message" className={styles.input} rows={5} placeholder="Please detail your flight number, preferred vehicle, or any specific requirements..."></textarea>
                </div>

                <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
