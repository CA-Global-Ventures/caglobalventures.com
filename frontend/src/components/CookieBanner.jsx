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
          className="fixed bottom-4 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 rounded-lg border border-[#1F2C4E] bg-[#111A38]/95 p-5 backdrop-blur-xl md:bottom-6 md:p-6"
          data-testid="cookie-banner"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
              <p className="text-sm text-[#A0AABF]">
                We use cookies to enhance your experience and analyse traffic, in line with GDPR.
                You can accept all or keep only essential cookies.
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                onClick={() => decide("essential")}
                className="rounded-sm border border-[#1F2C4E] px-4 py-2 text-sm text-[#A0AABF] transition-colors hover:text-white"
                data-testid="cookie-essential-btn"
              >
                Essential only
              </button>
              <button
                onClick={() => decide("all")}
                className="rounded-sm bg-[#C5A059] px-5 py-2 font-display text-sm font-bold text-[#0A1128] transition-colors hover:bg-[#D4AF37] active:scale-[0.97]"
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
