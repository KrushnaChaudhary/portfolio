import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

type GoatCounter = { count?: (opts: { path: string }) => void };

// count.js records the first page load on its own. In-app navigation does not
// reload the page, so each later route change is sent here.
export const PageViewTracker = () => {
  const { pathname } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const gc = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
    gc?.count?.({ path: `${import.meta.env.BASE_URL.replace(/\/$/, "")}${pathname}` });
  }, [pathname]);

  return null;
};
