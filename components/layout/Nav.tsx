"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const links = [
  { href: "/#about", label: "Info" },
  { href: "/#academics", label: "Academics" },
  { href: "/#certificates", label: "Certificates" },
  { href: "/#projects", label: "Projects" },
  { href: "/#employment", label: "Experience" },
  { href: "/#contact", label: "Contact" },
] as const;

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(true);

  const closeMenu = (restoreFocus: boolean) => {
    restoreFocusRef.current = restoreFocus;
    setOpen(false);
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    const panel = panelRef.current;
    const trigger = triggerRef.current;
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const getFocusable = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];

    getFocusable()[0]?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        restoreFocusRef.current = true;
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = getFocusable();
      if (focusable.length === 0) {
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    const media = window.matchMedia("(min-width: 768px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        restoreFocusRef.current = false;
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onMediaChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onMediaChange);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      if (restoreFocusRef.current) {
        const target = previous instanceof HTMLElement ? previous : trigger;
        target?.focus({ preventScroll: true });
      }
    };
  }, [open]);

  useEffect(() => {
    const sectionIds = links.map((link) => link.href.split("#")[1]);
    const isHome = pathname === "/";
    const sections = isHome
      ? sectionIds
          .map((id) => document.getElementById(id))
          .filter((section): section is HTMLElement => section !== null)
      : [];
    const routeActive = pathname.startsWith("/projects/")
      ? "#projects"
      : pathname.startsWith("/experience/")
        ? "#employment"
        : "";

    const computeActive = () => {
      if (!isHome || sections.length === 0) {
        return routeActive;
      }

      if (window.scrollY < 120) {
        return "";
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        return `#${sections[sections.length - 1].id}`;
      }

      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = "";

      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = `#${section.id}`;
        } else {
          break;
        }
      }

      return current;
    };

    let frame: number | null = null;
    const update = () => {
      frame = null;
      setScrolled(window.scrollY > 8);
      setActive(computeActive());
    };
    const onScroll = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(update);
      }
    };

    const initialFrame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(initialFrame);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <>
      <header
        className={`site-header sticky top-0 z-40 border-b border-border backdrop-blur transition-shadow duration-200 ${
          scrolled ? "bg-background/90 shadow-sm" : "bg-background/80"
        }`}
      >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          className="rounded-md text-sm font-semibold tracking-tight transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = active === `#${link.href.split("#")[1]}`;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0.5 h-0.5 origin-left rounded-full bg-accent-gold transition-transform duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            onClick={() => (open ? closeMenu(true) : setOpen(true))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            <span className="sr-only">Toggle navigation menu</span>
            <span aria-hidden="true" className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>
      </header>

      <div
        className={`fixed inset-0 z-50 md:hidden ${
          open ? "" : "pointer-events-none"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
          <div
            aria-hidden="true"
            onClick={() => closeMenu(true)}
            className={`absolute inset-0 bg-foreground/15 transition-opacity duration-200 ${
              open ? "opacity-100 backdrop-blur-lg" : "opacity-0 backdrop-blur-none"
            }`}
          />
          <div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className={`absolute inset-x-0 top-0 border-b border-border bg-background p-4 shadow-xl transition-all duration-300 ease-out ${
              open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
            }`}
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-2 pb-3">
              <span className="text-sm font-semibold tracking-tight">
                {profile.name}
              </span>
              <button
                type="button"
                onClick={() => closeMenu(true)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="sr-only">Close navigation menu</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="h-5 w-5"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <ul className="mx-auto flex max-w-6xl flex-col gap-1">
              {links.map((link) => {
                const isActive = active === `#${link.href.split("#")[1]}`;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => closeMenu(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`block rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? "bg-surface-muted text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mx-auto mt-3 flex max-w-6xl items-center gap-3 border-t border-border px-2 pt-3">
              <span className="text-sm font-medium text-muted-foreground">
                Appearance
              </span>
              <ThemeToggle />
            </div>
          </div>
      </div>
    </>
  );
}
