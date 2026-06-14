"use client";

import Link from "next/link";
import { formatPrice } from "@/data/properties";
import styles from "./PropertyCard.module.css";

export default function PropertyCard({ property }) {
  const { id, title, type, status, price, currency, location, bedrooms, bathrooms, area, areaUnit, images, featured } = property;

  const statusLabel = status === "for-sale" ? "For Sale" : "For Rent";
  const statusClass = status === "for-sale" ? styles.forSale : styles.forRent;

  return (
    <Link href={`/properties/${id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={images[0]}
          alt={title}
          className={styles.image}
          loading="lazy"
        />
        <div className={styles.badges}>
          {featured && <span className={styles.featured}>Featured</span>}
          <span className={`${styles.status} ${statusClass}`}>{statusLabel}</span>
        </div>
        <div className={styles.typeBadge}>
          {type}
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.location}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          {location}
        </p>

        <div className={styles.details}>
          <div className={styles.detail}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
            </svg>
            <span>{bedrooms} Beds</span>
          </div>
          <div className={styles.detail}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 10V5H3v5H2v9h2v-2h16v2h2v-9h-1zm-8-3h6v3h-6V7zm-8 3V7h6v3H5zm-1 5v-3h16v3H4z"/>
            </svg>
            <span>{bathrooms} Baths</span>
          </div>
          <div className={styles.detail}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 5H5C3.9 5 3 5.9 3 7v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 12H5V7h14v10z"/>
            </svg>
            <span>{area} {areaUnit}</span>
          </div>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>
            {formatPrice(price, currency)}
            {status === "for-rent" && <span className={styles.perMonth}>/mo</span>}
          </span>
          <span className={styles.arrow}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
