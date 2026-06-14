"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { properties } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import styles from "./page.module.css";

function PropertiesContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialType = searchParams.get("type") || "all";
  const initialStatus = searchParams.get("status") || "all";

  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState(initialType);
  const [status, setStatus] = useState(initialStatus);
  const [sortBy, setSortBy] = useState("default");

  const filteredProperties = useMemo(() => {
    let filtered = [...properties];

    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (type !== "all") {
      filtered = filtered.filter((p) => p.type === type);
    }

    if (status !== "all") {
      filtered = filtered.filter((p) => p.status === status);
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => b.yearBuilt - a.yearBuilt);
        break;
      case "area":
        filtered.sort((a, b) => b.area - a.area);
        break;
      default:
        filtered.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return parseInt(a.id) - parseInt(b.id);
        });
    }

    return filtered;
  }, [query, type, status, sortBy]);

  return (
    <>
      {/* Search & Filters */}
      <section className={styles.filtersSection}>
        <div className="container">
          <div className={styles.filtersInner}>
            <SearchBar variant="inline" />
            <div className={styles.filterRow}>
              <div className={styles.filterGroup}>
                <label>Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className={styles.filterSelect}>
                  <option value="all">All Types</option>
                  <option value="villa">Villas</option>
                  <option value="apartment">Apartments</option>
                  <option value="house">Houses</option>
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label>Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className={styles.filterSelect}>
                  <option value="all">All Status</option>
                  <option value="for-sale">For Sale</option>
                  <option value="for-rent">For Rent</option>
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label>Sort By</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.filterSelect}>
                  <option value="default">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="area">Largest Area</option>
                </select>
              </div>
              <div className={styles.resultCount}>
                {filteredProperties.length} property{filteredProperties.length !== 1 ? "ies" : "y"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className={styles.results}>
        <div className="container">
          {filteredProperties.length > 0 ? (
            <div className={styles.grid}>
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <h3>No properties found</h3>
              <p>Try adjusting your search criteria or filters to find more results.</p>
              <button
                className="btn btn-outline"
                onClick={() => { setQuery(""); setType("all"); setStatus("all"); }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function PropertiesLoading() {
  return (
    <section className={styles.filtersSection}>
      <div className="container">
        <div style={{ textAlign: "center", padding: "60px 0" }}>
          <div style={{
            width: 40, height: 40, border: "3px solid var(--border)",
            borderTopColor: "var(--accent)", borderRadius: "50%",
            margin: "0 auto", animation: "spin 0.8s linear infinite"
          }} />
          <p style={{ marginTop: 16, color: "var(--text-secondary)" }}>Loading properties...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    </section>
  );
}

export default function PropertiesPage() {
  return (
    <>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.headerBg} />
        <div className={styles.headerOverlay} />
        <div className={`container ${styles.headerContent}`}>
          <h1>Browse Properties</h1>
          <p>Discover your perfect home from our curated collection</p>
        </div>
      </section>

      <Suspense fallback={<PropertiesLoading />}>
        <PropertiesContent />
      </Suspense>
    </>
  );
}
