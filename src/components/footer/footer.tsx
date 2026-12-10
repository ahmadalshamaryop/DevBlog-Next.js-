import Link from "next/link";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">© 2026 devblog</p>
        <div className="footer-links">
          <Link href="/posts">Posts</Link>
          <Link href="/about">About</Link>
        </div>
      </div>
    </footer>
  );
}
