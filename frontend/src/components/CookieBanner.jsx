import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie } from "lucide-react";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cav_cookie_consent");
    if (!consent) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  const decide = (value) => {
    localStorage.setItem("cav_cookie_consent", value);
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-2xl border border-[#E4E9F2] bg-white p-5 card-shadow-hover md:bottom-6 md:p-6"
          data-testid="cookie-banner"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
              <p className="text-sm text-[#5B6B84]">
                We use cookies to improve your experience, in line with GDPR. You can accept all or keep only essential cookies.
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                onClick={() => decide("essential")}
                className="rounded-full border border-[#E4E9F2] px-4 py-2 text-sm text-[#5B6B84] transition-colors hover:text-[#0A2540]"
                data-testid="cookie-essential-btn"
              >
                Essential only
              </button>
              <button
                onClick={() => decide("all")}
                className="rounded-full bg-[#1D4ED8] px-5 py-2 font-display text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.97]"
                data-testid="cookie-accept-btn"
              >
                Accept all
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
