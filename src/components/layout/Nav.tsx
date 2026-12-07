"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { OrbitalMark } from "@/components/ui/OrbitalMark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/home", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/now", label: "Now" },
  { href: "/memo", label: "Memo" },
  { href: "/log", label: "Log" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" aria-hidden>
      <motion.line
        x1={4} x2={20} y1={7} y2={7}
        stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"
        animate={{ y1: open ? 12 : 7, y2: open ? 12 : 7, rotate: open ? 45 : 0 }}
        style={{ originX: "12px", originY: "12px" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.line
        x1={4} x2={20} y1={12} y2={12}
        stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.line
        x1={4} x2={20} y1={17} y2={17}
        stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"
        animate={{ y1: open ? 12 : 17, y2: open ? 12 : 17, rotate: open ? -45 : 0 }}
        style={{ originX: "12px", originY: "12px" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        frame = 0;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Escape to close, and keep Tab inside the open panel.
  useEffect(() => {
    if (!mobileOpen) return;
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (items.length === 0) return;
      const head = items[0];
      const tail = items[items.length - 1];
      if (e.shiftKey && document.activeElement === head) {
        e.preventDefault();
        tail.focus();
      } else if (!e.shiftKey && document.activeElement === tail) {
        e.preventDefault();
        head.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 inset-x-0 z-50",
          "transition-all duration-300 ease-[var(--ease-out-quint)]",
          scrolled || mobileOpen
            ? "bg-[color:var(--color-foundation)]/90 backdrop-blur-xl border-b border-[color:var(--color-line)]"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10 h-16 flex items-center justify-between">
          <Link href="/home" className="flex items-center gap-3 group">
            <OrbitalMark size={32} />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[color:var(--color-warm-off-white)] hidden sm:block">
              Lawrence Nwuzor
            </span>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href as never}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 rounded-[var(--radius-tight)]",
                    "font-mono text-xs uppercase tracking-[0.14em]",
                    "transition-colors duration-[var(--duration-micro)]",
                    isActive
                      ? "text-[color:var(--color-warm-off-white)]"
                      : "text-[color:var(--color-mute)] hover:text-[color:var(--color-warm-off-white)]",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute -bottom-[1px] left-3 right-3 h-px bg-gradient-to-r from-transparent via-[var(--color-solar-gold)] to-transparent"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="/memo"
              className={cn(
                "ml-3 px-4 py-2 rounded-[var(--radius-tight)]",
                "font-mono text-xs uppercase tracking-[0.14em]",
                "border border-[color:var(--color-solar-gold)] text-[color:var(--color-solar-gold)]",
                "transition-all duration-[var(--duration-micro)]",
                "hover:bg-[color:var(--color-solar-gold)] hover:text-[color:var(--color-foundation)]",
                "hover:shadow-[0_0_20px_rgba(196,122,0,0.15)]",
              )}
            >
              The Memo
            </Link>
            <ThemeToggle className="ml-2" />
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              "lg:hidden p-2 -mr-2 rounded-[var(--radius-tight)]",
              "text-[color:var(--color-warm-off-white)]",
              "transition-colors duration-[var(--duration-micro)]",
              "hover:bg-white/5",
            )}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-[color:var(--color-foundation)]/95 backdrop-blur-xl" />

            <div className="relative h-full flex flex-col justify-center px-8 sm:px-12">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{
                        delay: 0.05 + i * 0.05,
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={link.href as never}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "block py-3",
                          "font-mono text-sm uppercase tracking-[0.14em]",
                          "transition-colors duration-[var(--duration-micro)]",
                          isActive
                            ? "text-[color:var(--color-solar-gold)]"
                            : "text-[color:var(--color-mute)] hover:text-[color:var(--color-warm-off-white)]",
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.35, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="my-6 h-px bg-gradient-to-r from-[var(--color-solar-gold)]/40 via-[var(--color-solar-gold)]/20 to-transparent origin-left"
              />

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href="/memo"
                  className={cn(
                    "inline-block px-5 py-3 rounded-[var(--radius-tight)]",
                    "font-mono text-sm uppercase tracking-[0.14em]",
                    "border border-[color:var(--color-solar-gold)] text-[color:var(--color-solar-gold)]",
                    "transition-all duration-300",
                    "hover:bg-[color:var(--color-solar-gold)] hover:text-[color:var(--color-foundation)]",
                  )}
                >
                  The Memo
                </Link>
                <ThemeToggle className="ml-3" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
