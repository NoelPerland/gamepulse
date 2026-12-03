import Link from "next/link";
import ThemeToggle from "./theme-toggle";

export default function SiteHeader() {
  return (
    <header className="product-nav">
      <Link className="intro-brand" href="/">GamePulse</Link>
      <ThemeToggle />
    </header>
  );
}
