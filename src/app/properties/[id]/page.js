"use client";

import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { properties, formatPrice } from "@/data/properties";
import styles from "./page.module.css";
import PropertyCard from "@/components/PropertyCard";

export default function PropertyDetailPage() {
  const params = useParams();
  const property = properties.find((p) => p.id === params.id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) {
    notFound();
  }

  const relatedProperties = properties
    .filter((p) => p.id !== property.id && p.type === property.type)
    .slice(0, 3);

  return (
    <>
      {/* Hero Gallery */}
      <section className={styles.gallery}>
        <div className={styles.mainImage}>
          <img src={property.images[selectedImage]} alt={property.title} />
          <div className={styles.galleryOverlay}>
            <div className={styles.galleryBadges}>
              {property.featured && <span className={styles.featured}>Featured</span>}
              <span className={`${styles.status} ${property.status === "for-sale" ? styles.forSale : styles.forRent}`}>
                {property.status === "for-sale" ? "For Sale" : "For Rent"}
              </span>
            </div>
          </div>
        </div>
        <div className={styles.thumbnails}>
          {property.images.map((img, index) => (
            <button
              key={index}
              className={`${styles.thumb} ${selectedImage === index ? styles.activeThumb : ""}`}
              onClick={() => setSelectedImage(index)}
            >
              <img src={img} alt={`${property.title} - Image ${index + 1}`} />
            </button>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.mainContent}>
              {/* Title & Price */}
              <div className={styles.titleSection}>
                <div>
                  <h1 className={styles.title}>{property.title}</h1>
                  <div className={styles.location}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    {property.location}
                  </div>
                </div>
                <div className={styles.priceBlock}>
                  <span className={styles.price}>{formatPrice(property.price, property.currency)}</span>
                  {property.status === "for-rent" && <span className={styles.perMonth}>/month</span>}
                </div>
              </div>

              {/* Key Details */}
              <div className={styles.keyDetails}>
                <div className={styles.keyDetail}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 9c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                  </svg>
                  <span className={styles.keyValue}>{property.bedrooms}</span>
                  <span className={styles.keyLabel}>Bedrooms</span>
                </div>
                <div className={styles.keyDetail}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 10V5H3v5H2v9h2v-2h16v2h2v-9h-1zm-8-3h6v3h-6V7zm-8 3V7h6v3H5zm-1 5v-3h16v3H4z"/>
                  </svg>
                  <span className={styles.keyValue}>{property.bathrooms}</span>
                  <span className={styles.keyLabel}>Bathrooms</span>
                </div>
                <div className={styles.keyDetail}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 5H5C3.9 5 3 5.9 3 7v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 12H5V7h14v10z"/>
                  </svg>
                  <span className={styles.keyValue}>{property.area}</span>
                  <span className={styles.keyLabel}>{property.areaUnit}</span>
                </div>
                <div className={styles.keyDetail}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                  </svg>
                  <span className={styles.keyValue}>{property.yearBuilt}</span>
                  <span className={styles.keyLabel}>Year Built</span>
                </div>
              </div>

              {/* Description */}
              <div className={styles.sectionBlock}>
                <h2>Description</h2>
                <p className={styles.description}>{property.description}</p>
              </div>

              {/* Features */}
              <div className={styles.sectionBlock}>
                <h2>Features &amp; Amenities</h2>
                <div className={styles.featureGrid}>
                  {property.features.map((feature, i) => (
                    <div key={i} className={styles.featureItem}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {feature}
                    </div>
                  ))}
                  {property.amenities.map((amenity, i) => (
                    <div key={`a-${i}`} className={styles.featureItem}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              {/* Agent Card */}
              <div className={styles.agentCard}>
                <div className={styles.agentHeader}>Listed By</div>
                <div className={styles.agentInfo}>
                  <img src={property.agent.image} alt={property.agent.name} className={styles.agentImg} />
                  <div>
                    <h4 className={styles.agentName}>{property.agent.name}</h4>
                    <p className={styles.agentRole}>Real Estate Agent</p>
                  </div>
                </div>
                <div className={styles.agentActions}>
                  <a href={`tel:${property.agent.phone}`} className={`${styles.agentBtn} ${styles.agentBtnPrimary}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    Call Now
                  </a>
                  <a href={`mailto:${property.agent.email}`} className={`${styles.agentBtn} ${styles.agentBtnSecondary}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    Email
                  </a>
                </div>
                <div className={styles.agentContact}>
                  <p>{property.agent.phone}</p>
                  <p>{property.agent.email}</p>
                </div>
              </div>

              {/* Inquiry Form */}
              <div className={styles.inquiryCard}>
                <h3>Interested in this property?</h3>
                <p>Send us a message and we&apos;ll get back to you.</p>
                <form className={styles.inquiryForm}>
                  <input type="text" placeholder="Your Name" className={styles.inquiryInput} />
                  <input type="email" placeholder="Your Email" className={styles.inquiryInput} />
                  <input type="tel" placeholder="Your Phone" className={styles.inquiryInput} />
                  <textarea placeholder="Your Message..." rows={3} className={styles.inquiryInput} defaultValue={`Hi, I'm interested in ${property.title} at ${property.location}. Please send me more details.`} />
                  <button type="submit" className={`btn btn-accent ${styles.inquiryBtn}`}>
                    Send Inquiry
                  </button>
                </form>
              </div>

              {/* Property ID */}
              <div className={styles.propertyId}>
                <span>Property ID: SKM-{property.id.padStart(4, "0")}</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Properties */}
      {relatedProperties.length > 0 && (
        <section className={styles.related}>
          <div className="container">
            <div className="section-header">
              <div className="accent-line" />
              <h2>Similar Properties</h2>
              <p>You might also be interested in these listings</p>
            </div>
            <div className={styles.relatedGrid}>
              {relatedProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
