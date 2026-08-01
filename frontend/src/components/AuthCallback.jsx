import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { postSession } from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function AuthCallback() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;
    const params = new URLSearchParams(window.location.hash.replace("#", ""));
    const sid = params.get("session_id");
    (async () => {
      if (sid) {
        try {
          const res = await postSession(sid);
          setUser(res.data);
        } catch { /* ignore, admin page will show login */ }
      }
      window.history.replaceState(null, "", window.location.pathname);
      navigate("/admin", { replace: true });
    })();
  }, [navigate, setUser]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#F5F8FC]">
      <Loader2 className="h-8 w-8 animate-spin text-[#1D4ED8]" />
      <p className="text-sm text-[#5B6B84]">Signing you in…</p>
    </div>
  );
}
