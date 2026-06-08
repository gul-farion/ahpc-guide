import { useEffect, useState } from "react";

/**
 * Hook that returns true when the device is a "coarse" pointer device (typical mobile).
 * It uses a media query instead of user‑agent sniffing, which is more reliable.
 */
export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    // Initial value
    setIsMobile(mq.matches);

    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isMobile;
};
