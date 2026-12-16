"use client";

import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const IDLE_TIMEOUT_MS = 30 * 60 * 1000;

export default function AdminIdleLogout() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/admin/login") return;

    let lastActivityAt = Date.now();
    let isSigningOut = false;
    let timeoutId: number;

    const logout = () => {
      if (isSigningOut) return;
      isSigningOut = true;
      void signOut({ redirectTo: "/" });
    };

    const scheduleLogout = () => {
      window.clearTimeout(timeoutId);
      const remaining = IDLE_TIMEOUT_MS - (Date.now() - lastActivityAt);
      timeoutId = window.setTimeout(logout, Math.max(remaining, 0));
    };

    const recordActivity = () => {
      if (Date.now() - lastActivityAt >= IDLE_TIMEOUT_MS) {
        logout();
        return;
      }

      lastActivityAt = Date.now();
      scheduleLogout();
    };

    const checkInactivity = () => {
      if (Date.now() - lastActivityAt >= IDLE_TIMEOUT_MS) {
        logout();
      } else {
        scheduleLogout();
      }
    };

    const activityEvents = [
      "pointerdown",
      "pointermove",
      "keydown",
      "scroll",
      "touchstart",
    ] as const;

    activityEvents.forEach((event) => {
      document.addEventListener(event, recordActivity, { passive: true });
    });
    document.addEventListener("visibilitychange", checkInactivity);
    scheduleLogout();

    return () => {
      window.clearTimeout(timeoutId);
      activityEvents.forEach((event) => {
        document.removeEventListener(event, recordActivity);
      });
      document.removeEventListener("visibilitychange", checkInactivity);
    };
  }, [pathname]);

  return null;
}
