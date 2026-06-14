import Link from "next/link";
import styles from "./page.module.css";

export default function AboutPage() {
  const team = [
    {
      name: "Sarah Khan",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300",
      bio: "With over 15 years of experience in luxury real estate, Sarah founded SKM Realtor with a vision to transform the property buying experience.",
    },
    {
      name: "Michael Torres",
      role: "Head of Sales",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
      bio: "Michael brings 12 years of expertise in residential and commercial property sales, consistently exceeding client expectations.",
    },
    {
      name: "Emily Watson",
      role: "Senior Agent",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
      bio: "Emily specializes in helping families find their dream homes. Her attentive approach ensures a smooth, stress-free process.",
    },
    {
      name: "James Liu",
      role: "Property Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
      bio: "James oversees property management operations with a keen eye for detail and a commitment to tenant satisfaction.",
    },
  ];

  return (
    <>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.headerBg} />
        <div className={styles.headerOverlay} />
        <div className={`container ${styles.headerContent}`}>
          <h1>About SKM Realtor</h1>
          <p>Your trusted partner in real estate excellence</p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className={styles.story}>
            <div className={styles.storyImage}>
              <img
                src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600"
                alt="SKM Realtor Team"
              />
            </div>
            <div className={styles.storyContent}>
              <div className="accent-line" />
              <h2>Our Story</h2>
              <p>
                Founded in 2015, SKM Realtor has grown from a small boutique agency into one of the
                most trusted names in real estate. Our journey began with a simple belief: that finding
                the perfect property should be an exciting, transparent, and rewarding experience.
              </p>
              <p>
                Over the years, we&apos;ve helped thousands of clients buy, sell, and rent properties
                across the country. Our deep market knowledge, combined with a personalized approach,
                ensures every client receives the attention and expertise they deserve.
              </p>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>500+</span>
                  <span className={styles.statLabel}>Properties Sold</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>98%</span>
                  <span className={styles.statLabel}>Satisfaction Rate</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>50+</span>
                  <span className={styles.statLabel}>Industry Awards</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className={styles.mission}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <h3>Our Mission</h3>
              <p>To deliver exceptional real estate experiences through integrity, innovation, and unwavering commitment to our clients&apos; goals.</p>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12l2 2 4-4"></path>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3>Our Values</h3>
              <p>Trust, transparency, and excellence are at the core of everything we do. We put our clients first, always.</p>
            </div>
            <div className={styles.missionCard}>
              <div className={styles.missionIcon}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 3 21 3 21 8"></polyline>
                  <line x1="4" y1="20" x2="21" y2="3"></line>
                  <polyline points="21 16 21 21 16 21"></polyline>
                  <line x1="15" y1="15" x2="21" y2="21"></line>
                  <line x1="4" y1="4" x2="9" y2="9"></line>
                </svg>
              </div>
              <h3>Our Vision</h3>
              <p>To be the most trusted and innovative real estate company, setting new standards for excellence in the industry.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.team}>
        <div className="container">
          <div className="section-header">
            <div className="accent-line" />
            <h2>Meet Our Team</h2>
            <p>Dedicated professionals committed to your success</p>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, i) => (
              <div key={i} className={styles.teamCard}>
                <div className={styles.teamImage}>
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <span className={styles.teamRole}>{member.role}</span>
                <p>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaBg} />
        <div className={`container ${styles.ctaContent}`}>
          <h2>Ready to Work With Us?</h2>
          <p>Let&apos;s start your real estate journey together.</p>
          <div className={styles.ctaBtns}>
            <Link href="/contact" className="btn btn-accent btn-lg">
              Get In Touch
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
