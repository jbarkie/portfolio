import type { Metadata } from "next";
import NotFound from "../components/NotFound";
import "../static/css/styles.css";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Page not found | Joseph Barkie",
};

// Exported as 404.html, which GitHub Pages serves for any unknown address.
export default function NotFoundPage() {
  return (
    <div className="App">
      <NotFound />
    </div>
  );
}
