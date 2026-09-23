import { site } from "@/data/site";

export default function Navigation() {
  return (
    <header className="navigation">
      <div className="nav-inner">
        <a
          href="#top"
          className="nav-logo"
          aria-label="Home"
        >
          AP
        </a>

        <nav className="nav-links">
          {site.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <span className="nav-index">
          01—2026
        </span>
      </div>
    </header>
  );
}