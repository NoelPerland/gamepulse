import type { ReactNode } from "react";
import "./style.css";
export const metadata = {
  title: "GamePulse · Flight telemetry",
  description: "Player analytics and LiveOps console.",
};
const themeScript = `(() => {
  let saved;
  try { saved = localStorage.getItem("display-theme"); } catch {}
  document.documentElement.dataset.theme = saved === "light" || saved === "dark"
    ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
})();`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}} /></head>
      <body>
        {children}
      </body>
    </html>
  );
}
