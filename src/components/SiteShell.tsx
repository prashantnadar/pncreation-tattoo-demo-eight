import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { navigation, studio } from "../data/site";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="flex w-6 flex-col gap-[5px]" aria-hidden="true">
      <span className={`h-0.5 w-full bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
      <span className={`h-0.5 w-full bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
      <span className={`h-0.5 w-full bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
    </span>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <header className="relative z-20 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="font-display text-3xl font-semibold tracking-wide"
          aria-label={`${studio.name} home`}
        >
          scarvve<span className="text-accent">.</span>
        </Link>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/20 md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <MenuIcon open={menuOpen} />
        </button>
        <nav id="desktop-navigation" aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.page}
              to={item.href}
              end={item.page === "home"}
              className={({ isActive }) =>
                `text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-accent ${
                  isActive ? "text-accent" : "text-white/75"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id="primary-navigation"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-ink md:hidden"
          >
            <div className="flex flex-col px-5 py-3 sm:px-8">
              {navigation.map((item) => (
                <NavLink
                  key={item.page}
                  to={item.href}
                  end={item.page === "home"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-white/10 py-4 text-sm font-semibold uppercase tracking-[0.16em] last:border-0 ${
                      isActive ? "text-accent" : "text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr] lg:px-12 lg:py-20">
        <div>
          <Link to="/" className="font-display text-3xl font-semibold tracking-wide">
            scarvve<span className="text-accent">.</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/60">{studio.description}</p>
        </div>
        <div className="md:justify-self-end">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Explore</p>
          <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-10 gap-y-3">
            {navigation.map((item) => (
              <Link key={item.page} to={item.href} className="text-sm text-white/75 transition-colors hover:text-accent">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45">
        © {studio.year} {studio.name}. All rights reserved.
      </div>
    </footer>
  );
}

export function SiteShell() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
