import { Suspense, useEffect } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import PageLoader from "../PageLoader/PageLoader";

// Put this where <Outlet /> used to be. The old page fades out quickly, the new one fades and rises in.
// It also scrolls back to the top on every page change and loads lazy pages with a spinner.
export default function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.26, ease: [0.16, 1, 0.3, 1] },
        }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
      >
        <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
