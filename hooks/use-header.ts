import { useTheme } from "next-themes";
import { useCallback, useEffect, useId, useState } from "react";

export function useHeader() {
  const menuId = useId();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDark = resolvedTheme === "dark";
  const themeReady = resolvedTheme !== undefined;

  const selectDark = useCallback(() => {
    setTheme("dark");
  }, [setTheme]);

  const selectLight = useCallback(() => {
    setTheme("light");
  }, [setTheme]);

  const toggleMobileMenu = useCallback(() => {
    setMobileOpen((open) => !open);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    globalThis.window.addEventListener("keydown", onKeyDown);
    return () => globalThis.window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return {
    menuId,
    resolvedTheme,
    isDark,
    themeReady,
    selectDark,
    selectLight,
    mobileOpen,
    toggleMobileMenu,
    closeMobileMenu,
  };
}
