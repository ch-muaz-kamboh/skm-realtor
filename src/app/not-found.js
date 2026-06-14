import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--bg-light)",
      padding: "100px 20px 60px",
    }}>
      <div style={{ textAlign: "center", maxWidth: 500 }}>
        <div style={{
          fontSize: "7rem",
          fontWeight: 800,
          color: "var(--primary)",
          lineHeight: 1,
          marginBottom: 8,
          letterSpacing: "-4px",
        }}>
          4
          <span style={{ color: "var(--accent)" }}>0</span>
          4
        </div>
        <div style={{
          width: 60, height: 3, background: "var(--accent)",
          margin: "16px auto", borderRadius: 2,
        }} />
        <h1 style={{
          fontSize: "1.8rem", fontWeight: 700,
          color: "var(--primary)", marginBottom: 12,
        }}>
          Page Not Found
        </h1>
        <p style={{
          fontSize: "1rem", color: "var(--text-secondary)",
          lineHeight: 1.7, marginBottom: 32,
        }}>
          The property or page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let us help you find your way back.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary btn-lg">
            Go Home
          </Link>
          <Link href="/properties" className="btn btn-outline btn-lg">
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
