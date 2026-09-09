"use client";

import { useState, useEffect, useCallback, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONTAINER } from "@/lib/layout";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useAuth } from "@/components/AuthProvider";
import { Logo } from "@/components/brand/Logo";
import { NavIcon, type NavIconId } from "@/components/icons/NavIcons";

type NavLink = {
  href: string;
  label: string;
  shortLabel?: string;
  icon: NavIconId;
  emergency?: "stop" | "gov";
};

const SECTION_LINKS: NavLink[] = [
  { href: "/#tools", label: "Safety tools", shortLabel: "Safety", icon: "tools" },
  { href: "/#trending", label: "Trending", icon: "trending" },
  { href: "/#faq", label: "FAQ", icon: "faq" },
];

const EMERGENCY_LINKS: NavLink[] = [
  { href: "/scam-mode", label: "Scam Mode", shortLabel: "STOP", icon: "scam-mode", emergency: "stop" },
  {
    href: "/check/government-notice",
    label: "Digital arrest",
    shortLabel: "Gov",
    icon: "digital-arrest",
    emergency: "gov",
  },
];

const MOBILE_EXPLORE_LINKS: NavLink[] = [
  { href: "/#tools", label: "Safety tools", icon: "tools" },
  { href: "/#trending", label: "Trending", icon: "trending" },
  { href: "/#mobile-apps", label: "Mobile apps", icon: "mobile-apps" },
  { href: "/#faq", label: "FAQ", icon: "faq" },
];

const MOBILE_MORE_LINKS: NavLink[] = [
  { href: "/about", label: "About", icon: "about" },
  { href: "/contact", label: "Contact", icon: "contact" },
];

const MOBILE_MENU_SECTIONS: { title: string; links: NavLink[] }[] = [
  { title: "Emergency", links: EMERGENCY_LINKS },
  { title: "Explore", links: MOBILE_EXPLORE_LINKS },
  { title: "More", links: MOBILE_MORE_LINKS },
];

function mobileIconTone(link: NavLink): string {
  if (link.emergency === "stop") return "stop";
  if (link.emergency === "gov") return "gov";
  return link.icon;
}

function MenuToggleIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const HOME_SECTION_IDS = ["trending", "mobile-apps", "tools", "faq"];
const DESKTOP_MQ = "(min-width: 1024px)";

const NAV_ACTIVE =
  "bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-sm ring-1 ring-slate-200/80 dark:ring-slate-600/80";
const NAV_INACTIVE =
  "text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-white/80 dark:hover:bg-slate-700/80";

function hashFromHref(href: string) {
  const i = href.indexOf("#");
  return i >= 0 ? href.slice(i) : "";
}

export function Header() {
  const pathname = usePathname();
  const { user } = useAuth();
  const barRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const isNavActive = useCallback(
    (link: NavLink) => {
      if (link.href.startsWith("/#")) {
        return pathname === "/" && activeHash === hashFromHref(link.href);
      }
      return pathname === link.href || pathname.startsWith(`${link.href}/`);
    },
    [pathname, activeHash],
  );

  useLayoutEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty("--dg-header-h", `${el.offsetHeight}px`);
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    window.addEventListener("resize", syncHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncHeight);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const closeOnDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", closeOnDesktop);
    return () => mq.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = HOME_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target.id;
        if (top) setActiveHash(`#${top}`);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.55, 0.75] },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const closeMenu = () => setOpen(false);

  const onNavClick = (link: NavLink) => {
    const hash = hashFromHref(link.href);
    if (hash) setActiveHash(hash);
    closeMenu();
  };

  const mobileMenu =
    mounted && open ? (
      <div className="dg-mobile-menu-layer" role="presentation">
        <button
          type="button"
          className="dg-mobile-menu-backdrop"
          onClick={closeMenu}
          aria-label="Close menu"
        />
        <nav className="dg-mobile-menu-panel" aria-label="Mobile navigation">
          <div className="dg-mobile-menu-head">
            <span className="dg-mobile-menu-head-title">Menu</span>
            <button
              type="button"
              className="dg-mobile-menu-close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <MenuToggleIcon open />
            </button>
          </div>

          <div className="dg-mobile-menu-scroll">
            {MOBILE_MENU_SECTIONS.map((section, sectionIdx) => (
              <section key={section.title} className="dg-mobile-menu-section">
                <p className="dg-mobile-menu-section-title">{section.title}</p>
                <ul className="dg-mobile-menu-list">
                  {section.links.map((link) => {
                    const active = isNavActive(link);
                    const tone = mobileIconTone(link);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => onNavClick(link)}
                          className={`dg-mobile-menu-row${active ? " dg-mobile-menu-row--active" : ""}`}
                        >
                          <span className={`dg-mobile-menu-icon dg-mobile-menu-icon--${tone}`}>
                            <NavIcon id={link.icon} className="h-[15px] w-[15px]" />
                          </span>
                          <span className="dg-mobile-menu-label">{link.label}</span>
                          <svg
                            className="dg-mobile-menu-chevron"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden
                          >
                            <path
                              d="M6 4l4 4-4 4"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {sectionIdx < MOBILE_MENU_SECTIONS.length - 1 ? (
                  <div className="dg-mobile-menu-divider" aria-hidden />
                ) : null}
              </section>
            ))}
          </div>

          <div className="dg-mobile-menu-foot">
            <Link
              href={user ? "/account" : "/login"}
              onClick={closeMenu}
              className="dg-mobile-menu-account"
            >
              {user ? "Account" : "Sign in"}
            </Link>
            <div className="dg-mobile-menu-tools">
              <ThemeToggle className="!h-8 !w-8 !rounded-lg" />
              <LanguageToggle className="!h-8 !min-w-0 !px-2.5 !text-[11px] !rounded-lg !font-medium" />
            </div>
          </div>
        </nav>
      </div>
    ) : null;

  return (
    <>
      <header className={`dg-header${open ? " dg-header--menu-open" : ""}`}>
      <div className={SITE_CONTAINER}>
        <div ref={barRef} className="dg-header-inner">
          <Logo
            onClick={closeMenu}
            size="header"
            showTagline={false}
            showCompanyByline
            className="dg-header-logo"
          />

          <nav className="dg-header-desktop" aria-label="Main navigation">
            <div className="dg-header-pill">
              {SECTION_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isNavActive(link) ? "page" : undefined}
                  onClick={() => onNavClick(link)}
                  className={`dg-header-pill-link ${isNavActive(link) ? NAV_ACTIVE : NAV_INACTIVE}`}
                >
                  <span className="hidden xl:inline">{link.label}</span>
                  <span className="xl:hidden">{link.shortLabel ?? link.label}</span>
                </Link>
              ))}
            </div>

            <span className="dg-header-divider" aria-hidden />

            {EMERGENCY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                title={link.label}
                aria-current={isNavActive(link) ? "page" : undefined}
                onClick={() => onNavClick(link)}
                className={`dg-header-ghost ${
                  link.emergency === "stop" ? "dg-header-ghost--danger" : "dg-header-ghost--warn"
                } ${isNavActive(link) ? "ring-1 ring-current/25" : ""}`}
              >
                <NavIcon id={link.icon} className="h-3.5 w-3.5" />
                <span className="hidden 2xl:inline">{link.label}</span>
                <span className="2xl:hidden">{link.shortLabel}</span>
              </Link>
            ))}

            <Link
              href="/#mobile-apps"
              onClick={() => onNavClick({ href: "/#mobile-apps", label: "Mobile apps", icon: "mobile-apps" })}
              className="dg-header-icon-btn"
              title="Mobile apps"
              aria-label="Mobile apps"
            >
              <NavIcon id="mobile-apps" className="h-3.5 w-3.5" />
            </Link>

            <Link
              href={user ? "/account" : "/login"}
              className="dg-header-ghost text-slate-600 dark:text-slate-300 !px-2"
            >
              {user ? "Account" : "Login"}
            </Link>

            <Link href="/check/message" className="dg-header-cta">
              <NavIcon id="check-now" className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Check now</span>
              <span className="xl:hidden">Check</span>
            </Link>

            <ThemeToggle className="!h-8 !w-8 !rounded-lg !border-slate-200 dark:!border-slate-600" />
            <LanguageToggle className="!h-8 !px-2 !py-0 !text-xs !rounded-lg" />
          </nav>

          <div className="dg-header-mobile">
            <Link href="/check/message" className="dg-mobile-check-pill">
              <NavIcon id="check-now" className="h-4 w-4" />
              Check
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`dg-mobile-menu-toggle${open ? " dg-mobile-menu-toggle--open" : ""}`}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <MenuToggleIcon open={open} />
            </button>
          </div>
        </div>
      </div>
      </header>

      {mobileMenu && createPortal(mobileMenu, document.body)}
    </>
  );
}
