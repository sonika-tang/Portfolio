import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/experience", label: "Experience & Award" },
  { to: "/projects", label: "Work" },
  { to: "/certifications", label: "Certifications" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <>
      <a
        href="#main"
        className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 bg-paper/85 backdrop-blur-sm transition-colors",
          scrolled ? "border-b border-line" : "border-b border-transparent"
        )}
      >
        <div className="measure">
          <div className="flex h-16 items-center justify-between">
            <Link
              to="/"
              className="focus-ring text-[0.95rem] font-semibold tracking-tight text-ink"
              aria-label="Tang Sonika — home"
            >
              Tang&nbsp;Sonika
            </Link>

            <nav className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "text-[0.9rem] transition-colors",
                      isActive ? "text-ink" : "text-ink-3 hover:text-ink"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <span className="h-4 w-px bg-line-2" aria-hidden />
              <ThemeToggle />
            </nav>

            <div className="flex items-center gap-1 lg:hidden">
              <ThemeToggle />
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="focus-ring grid h-9 w-9 place-items-center rounded-full text-ink"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-paper lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="measure flex h-16 items-center justify-between">
              <span className="text-[0.95rem] font-semibold">Tang Sonika</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="focus-ring grid h-9 w-9 place-items-center rounded-full">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="measure mt-4 flex flex-col">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.4 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "block border-b border-line py-4 text-2xl tracking-tight transition-colors",
                        isActive ? "text-ink" : "text-ink-2 hover:text-ink"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
