"use client";

import Link from "next/link";
import { cn, NAV_ITEMS } from "@/lib";
import { useHeader } from "@/hooks";

import { HamburgerMenu } from "../../svg/hamburger-menu";
import { Logo } from "../../svg/logo";
import { Button } from "../../ui/button";
import { MenuClose } from "../../svg/menu-close";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const {
    menuId,
    resolvedTheme,
    isDark,
    themeReady,
    selectDark,
    selectLight,
    mobileOpen,
    toggleMobileMenu,
    closeMobileMenu,
  } = useHeader();

  return (
    <header className="relative z-50 py-5 xl:py-6 bg-neutral-950">
      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary-500 to-transparent" />
      <div className="container-wrapper flex items-center justify-between gap-5 lg:gap-6">
        <Link
          href="/"
          aria-label="PPA Home"
          className="relative z-10 flex shrink-0 items-center gap-2 outline-offset-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-primary-500"
        >
          <Logo
            width={84}
            height={31}
            className="h-[26px] w-auto lg:h-[31px]"
            fill={resolvedTheme === "light" ? "black" : "white"}
            stroke={resolvedTheme === "light" ? "black" : "white"}
          />
        </Link>

        <nav
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          aria-label="Primary"
        >
          <ul className="flex items-center gap-6 xl:gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "text-[14px] font-medium transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500 xl:text-[15px]",
                    resolvedTheme === "light" ? "text-neutral-900" : "text-neutral-300",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-6 sm:gap-8">
          {themeReady ? (
            <ThemeToggle isDark={isDark} onSelectDark={selectDark} onSelectLight={selectLight} />
          ) : (
            <div className="h-11 w-20 shrink-0 rounded-full bg-neutral-700" aria-hidden />
          )}

          <Button variant="primary" className="hidden lg:block">
            Enroll now
          </Button>

          <button
            type="button"
            className="flex size-12.5 md:size-15 items-center justify-center rounded-full bg-neutral-700 text-white transition-colors hover:bg-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            onClick={toggleMobileMenu}
          >
            {mobileOpen ? (
              <MenuClose className="size-5" />
            ) : (
              <HamburgerMenu stroke="currentColor" />
            )}
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {mobileOpen && <MobileNav menuId={menuId} closeMobileMenu={closeMobileMenu} />}
    </header>
  );
}
