"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./SearchBar.module.css";

export default function SearchBar({ variant = "hero" }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (type !== "all") params.set("type", type);
    if (status !== "all") params.set("status", status);
    router.push(`/properties?${params.toString()}`);
  };

  const isHero = variant === "hero";

  return (
    <form className={`${styles.searchBar} ${isHero ? styles.hero : styles.inline}`} onSubmit={handleSearch}>
      <div className={styles.inputGroup}>
        <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          placeholder={isHero ? "Search by city, address, or zip..." : "Search properties..."}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={styles.selectGroup}>
        <select value={type} onChange={(e) => setType(e.target.value)} className={styles.select}>
          <option value="all">All Types</option>
          <option value="villa">Villas</option>
          <option value="apartment">Apartments</option>
          <option value="house">Houses</option>
        </select>
      </div>

      <div className={styles.selectGroup}>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={styles.select}>
          <option value="all">All Status</option>
          <option value="for-sale">For Sale</option>
          <option value="for-rent">For Rent</option>
        </select>
      </div>

      <button type="submit" className={styles.submitBtn}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        {isHero ? "Search" : ""}
      </button>
    </form>
  );
}
