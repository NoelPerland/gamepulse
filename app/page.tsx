import ProductIntro from "./product-intro";
import SiteHeader from "./site-header";
import Dashboard from "./dashboard";

export default function Home() {
  return <>
    <SiteHeader />
    <ProductIntro />
    <Dashboard />
  </>;
}
