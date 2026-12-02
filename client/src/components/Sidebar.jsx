// The sidebar shown on every screen.

import { Link, useLocation } from "react-router";

const navLinks = [
  { to: "/", label: "Dashboard" },
  { to: "/library", label: "Research Library" },
  { to: "/library?type=question", label: "Questions" },
  { to: "/library?type=discovery", label: "Discoveries" },
  { to: "/sources", label: "Sources" },
  { to: "/settings", label: "Settings", className: "nav-settings" } // nav-settings: placed at the bottom
];

function Sidebar() {
  const location = useLocation();

  // The current page includes the query string, so Research Library, Questions, and
  // Discoveries (all /library) are told apart. React Router's NavLink only compares the path.
  const currentPage = location.pathname + location.search;

  return (
    <aside className="sidebar">
      <p className="app-name">Rabbit Tracks Journal</p>
      <nav aria-label="Main navigation">
        <ul className="nav-list">
          {navLinks.map((link) => (
            <li key={link.to} className={link.className}>
              {/* aria-current="page" highlights the link (styles.css) and is read out by screen readers */}
              <Link to={link.to} aria-current={link.to === currentPage ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
