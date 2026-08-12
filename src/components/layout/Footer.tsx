import { Link } from "react-router-dom";
import { site } from "@/data/site";

const explore = [
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Work" },
  { to: "/achievements", label: "Achievements" },
  { to: "/resume", label: "Résumé" },
];
const more = [
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-30 border-t border-line">
      <div className="measure py-18">
        {/* Closing line */}
        <p className="max-w-2xl text-title font-medium tracking-tight text-balance">
          Open to work
        </p>
        <Link
          to="/contact"
          className="a-underline mt-4 inline-block text-lg text-ink"
        >
          Start a conversation →
        </Link>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="label">Explore</div>
            <ul className="mt-4 space-y-2.5">
              {explore.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[0.95rem] text-ink-2 transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label">More</div>
            <ul className="mt-4 space-y-2.5">
              {more.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[0.95rem] text-ink-2 transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label">Elsewhere</div>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] text-ink-2 transition-colors hover:text-ink">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] text-ink-2 transition-colors hover:text-ink">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="text-[0.95rem] text-ink-2 transition-colors hover:text-ink">
                  Email
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="label">Contact</div>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink-2">
              <li>{site.email}</li>
              <li>{site.phone}</li>
              <li>{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-2 border-t border-line pt-8 text-[0.82rem] text-ink-3 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Tang Sonika</p>
          <p>Phnom Penh, Cambodia — building from here to Japan.</p>
        </div>
      </div>
    </footer>
  );
}
