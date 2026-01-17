"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>MyApp</h2>

      <div>
        <Link href="/login/signup" style={styles.link}>Signup</Link>
        <Link href="/login/signin" style={styles.link}>Login</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    borderBottom: "1px solid #333",
  },
  link: {
    marginLeft: "15px",
    textDecoration: "none",
  },
};
