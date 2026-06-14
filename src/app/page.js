"use client";

import Link from "next/link";
import { properties } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import styles from "./page.module.css";

const featuredProperties = properties.filter((p) => p.featured);

export default function HomePage() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroBadge}>Premium Real Estate Services</div>
          <h1 className={styles.heroTitle}>
            Find Your <span className={styles.accent}>Dream Home</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover exceptional properties curated for those who demand the best.
            From luxury estates to modern city living &mdash; we have it all.
          </p>
          <SearchBar variant="hero" />
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>200+</span>
              <span className={styles.statLabel}>Properties</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Cities</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>98%</span>
              <span className={styles.statLabel}>Client Satisfaction</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Happy Clients</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Featured Properties ===== */}
      <section className={styles.featured}>
        <div className="container">
          <div className="section-header">
            <div className="accent-line" />
            <h2>Featured Properties</h2>
            <p>Hand-picked selections of the finest properties on the market</p>
          </div>
          <div className={styles.grid}>
            {featuredProperties.map((property) => (
              <div key={property.id} className={styles.gridItem}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
          <div className={styles.seeAll}>
            <Link href="/properties" className="btn btn-primary btn-lg">
              View All Properties
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Why Choose Us ===== */}
      <section className={styles.whyUs}>
        <div className="container">
          <div className="section-header">
            <div className="accent-line" />
            <h2>Why Choose SKM Realtor?</h2>
            <p>We go above and beyond to deliver exceptional real estate experiences</p>
          </div>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </div>
              <h3>Prime Locations</h3>
              <p>Access to the most desirable properties in top neighborhoods and cities across the country.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <h3>Expert Guidance</h3>
              <p>Professional agents with deep market knowledge guide you through every step of your journey.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <h3>Hassle-Free Process</h3>
              <p>From property tours to closing, we handle all the details so you can focus on what matters.</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 12 20 22 4 22 4 12"></polyline>
                  <rect x="2" y="7" width="20" height="5"></rect>
                  <line x1="12" y1="22" x2="12" y2="7"></line>
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
                </svg>
              </div>
              <h3>Fair Market Value</h3>
              <p>Transparent pricing backed by comprehensive market analysis and data-driven insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Property Categories ===== */}
      <section className={styles.categories}>
        <div className="container">
          <div className="section-header">
            <div className="accent-line" />
            <h2>Browse by Type</h2>
            <p>Find exactly what you&apos;re looking for from our diverse portfolio</p>
          </div>
          <div className={styles.catGrid}>
            <Link href="/properties?type=villa" className={styles.catCard}>
              <div className={styles.catIcon}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                </svg>
              </div>
              <h3>Luxury Villas</h3>
              <p>25 properties</p>
            </Link>
            <Link href="/properties?type=apartment" className={styles.catCard}>
              <div className={styles.catIcon}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                  <line x1="9" y1="6" x2="10" y2="6"></line>
                  <line x1="14" y1="6" x2="15" y2="6"></line>
                  <line x1="9" y1="10" x2="10" y2="10"></line>
                  <line x1="14" y1="10" x2="15" y2="10"></line>
                  <line x1="9" y1="14" x2="10" y2="14"></line>
                  <line x1="14" y1="14" x2="15" y2="14"></line>
                </svg>
              </div>
              <h3>Apartments</h3>
              <p>85 properties</p>
            </Link>
            <Link href="/properties?type=house" className={styles.catCard}>
              <div className={styles.catIcon}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"></path>
                  <path d="M9 21V12h6v9"></path>
                </svg>
              </div>
              <h3>Family Homes</h3>
              <p>60 properties</p>
            </Link>
            <Link href="/properties?status=for-rent" className={styles.catCard}>
              <div className={styles.catIcon}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h3>Rentals</h3>
              <p>30 properties</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className={styles.cta}>
        <div className={styles.ctaBg} />
        <div className={`container ${styles.ctaContent}`}>
          <h2>Ready to Find Your Perfect Property?</h2>
          <p>Schedule a consultation with our expert agents today.</p>
          <div className={styles.ctaBtns}>
            <Link href="/contact" className="btn btn-accent btn-lg">
              Book a Consultation
            </Link>
            <Link href="/properties" className="btn btn-outline-light btn-lg">
              Browse Properties
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
