import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "./components/Button";
import { StatCard } from "./components/StatCard";
import "./styles.css";

function App() {
  return (
    <main className="shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Client dashboard</p>
          <h1>Revenue overview</h1>
          <p className="summary">A small fixture app with reusable components and theme-like CSS variables.</p>
        </div>
        <Button>Export</Button>
      </section>
      <section className="stats-grid">
        <StatCard label="Monthly revenue" value="$128.4K" />
        <StatCard label="Active accounts" value="2,418" />
        <StatCard label="Conversion" value="8.2%" />
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
