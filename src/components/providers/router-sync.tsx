"use client";

import { useEffect } from "react";
import { useRouter } from "@/lib/router/store";

/**
 * Syncs the virtual SPA router with the browser URL hash so views are
 * shareable, back/forward works, and the address bar reflects the page.
 */
export function RouterSync() {
  const setFromHash = useRouter((s) => s.setFromHash);

  useEffect(() => {
    // initialize from current hash
    setFromHash(window.location.hash);
    const onHashChange = () => setFromHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    // popstate covers back/forward even when hash unchanged
    const onPop = () => setFromHash(window.location.hash);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onPop);
    };
  }, [setFromHash]);

  return null;
}
