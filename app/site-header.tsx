import Link from "next/link";
import ThemeToggle from "./theme-toggle";

export default function SiteHeader() {
  return (
    <header className="product-nav">
      <Link className="intro-brand" href="/">GamePulse</Link>
      <nav aria-label="Main navigation">
        <Link href="/#featured">Featured games</Link>
        <Link href="/catalog">Game catalog</Link>
        <Link href="/#workspace">Telemetry demo</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
