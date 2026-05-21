import { useState, type ReactNode } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import {
  BookIcon,
  ChatIcon,
  CompassIcon,
  HomeIcon,
  InfoIcon,
  MenuIcon,
  PlayIcon,
  RouteIcon,
  SearchIcon,
  VoiceIcon,
} from "./Icons";

interface LayoutProps {
  children: ReactNode;
}

const LEVELS: Array<{ key: "A1" | "A2" | "B1" | "B2" | "C1"; label: string }> = [
  { key: "A1", label: "A1 – Beginner" },
  { key: "A2", label: "A2 – Elementary" },
  { key: "B1", label: "B1 – Intermediate" },
  { key: "B2", label: "B2 – Upper Int." },
  { key: "C1", label: "C1 – Advanced" },
];

export default function Layout({ children }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const urlQuery = params.get("q") ?? "";
  // Track a local draft separately from the URL. While the user is typing we
  // honour the draft; once they submit (or the URL changes from elsewhere)
  // we drop back to the URL value.
  const [draft, setDraft] = useState<string | null>(null);
  const query = draft ?? urlQuery;

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    setDraft(null);
    navigate(q ? `/?q=${encodeURIComponent(q)}` : "/");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <button
            className="menu-btn"
            aria-label="Toggle menu"
            onClick={() => setCollapsed((c) => !c)}
          >
            <MenuIcon />
          </button>
          <Link to="/" className="brand" aria-label="DeutschTube home">
            <span className="brand-mark">
              <PlayIcon width={18} height={18} />
            </span>
            <span className="brand-name">
              DeutschTube<span>DE</span>
            </span>
          </Link>
        </div>

        <nav className="nav-tabs" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-tab${isActive ? " active" : ""}`}
          >
            Watch
          </NavLink>
          <NavLink
            to="/curriculum"
            className={({ isActive }) => `nav-tab${isActive ? " active" : ""}`}
          >
            Curriculum
          </NavLink>
          <NavLink
            to="/tutor"
            className={({ isActive }) => `nav-tab${isActive ? " active" : ""}`}
          >
            Tutor
          </NavLink>
          <NavLink
            to="/resources"
            className={({ isActive }) => `nav-tab${isActive ? " active" : ""}`}
          >
            Resources
          </NavLink>
        </nav>

        <div className="topbar-center">
          <form className="search" onSubmit={submitSearch}>
            <input
              type="text"
              placeholder="Search lessons, topics, vocabulary…"
              value={query}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Search"
            />
            <button className="search-btn" type="submit" aria-label="Search">
              <SearchIcon />
            </button>
          </form>
        </div>

        <div className="topbar-right">
          <Link
            to="/about"
            className="menu-btn"
            aria-label="About"
            title="About"
          >
            <InfoIcon />
          </Link>
          <div className="avatar" aria-hidden>
            DE
          </div>
        </div>
      </header>

      <div className="layout">
        <aside className={`sidebar${collapsed ? " collapsed" : ""}`}>
          <div className="sidebar-section">
            <SidebarLink to="/" icon={<HomeIcon />} label="Home" end />
            <SidebarLink
              to="/lessons"
              icon={<BookIcon />}
              label="Reading"
              end={false}
            />
            <SidebarLink
              to="/curriculum"
              icon={<RouteIcon />}
              label="Curriculum"
              end={false}
            />
            <SidebarLink
              to="/tutor"
              icon={<ChatIcon />}
              label="Tutor"
              end={false}
            />
            <SidebarLink
              to="/resources"
              icon={<CompassIcon />}
              label="Resources"
              end={false}
            />
            <SidebarLink
              to="/about"
              icon={<InfoIcon />}
              label="About"
              end={false}
            />
          </div>

          {!collapsed && (
            <>
              <div className="sidebar-section">
                <div className="sidebar-title">Levels</div>
                {LEVELS.map((lvl) => (
                  <NavLink
                    key={lvl.key}
                    to={`/?level=${lvl.key}`}
                    className={({ isActive }) =>
                      `sidebar-item${isActive ? " active" : ""}`
                    }
                  >
                    <span className="sidebar-icon">
                      <VoiceIcon />
                    </span>
                    <span className="sidebar-item-label">{lvl.label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="sidebar-footer">
                Free, original German readings with audio &amp; quizzes.
                <br />
                Curated links to DW, Goethe and more.
              </div>
            </>
          )}
        </aside>

        <main className="main">{children}</main>
      </div>
    </div>
  );
}

interface SidebarLinkProps {
  to: string;
  icon: ReactNode;
  label: string;
  end: boolean;
}

function SidebarLink({ to, icon, label, end }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `sidebar-item${isActive ? " active" : ""}`
      }
    >
      <span className="sidebar-icon">{icon}</span>
      <span className="sidebar-item-label">{label}</span>
      <span className="sidebar-icon-label">{label}</span>
    </NavLink>
  );
}
