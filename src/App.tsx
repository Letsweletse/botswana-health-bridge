import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, lazy, Suspense } from "react";
import Landing from "./pages/Landing";

/* Every route except the landing page is split out of the main bundle so a
   first-time visitor does not download the admin and dashboard code. */
const Index = lazy(() => import("./pages/Index"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Search = lazy(() => import("./pages/Search"));
const Facilities = lazy(() => import("./pages/Facilities"));
const Consultant = lazy(() => import("./pages/Consultant"));
const Delivery = lazy(() => import("./pages/Delivery"));
const DeliveryAdmin = lazy(() => import("./pages/DeliveryAdmin"));
const ConsultantAdmin = lazy(() => import("./pages/ConsultantAdmin"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const CampaignAdmin = lazy(() => import("./pages/CampaignAdmin"));
const WhatsAppWebhookAdmin = lazy(() => import("./pages/WhatsAppWebhookAdmin"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Scanner = lazy(() => import("./pages/Scanner"));
const Partners = lazy(() => import("./pages/Partners"));
const Pay = lazy(() => import("./pages/Pay"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Pulse = lazy(() => import("./pages/Pulse"));
const PulseBulletin = lazy(() => import("./pages/PulseBulletin"));
const PulseAck = lazy(() => import("./pages/PulseAck"));
const PulseAdmin = lazy(() => import("./pages/PulseAdmin"));
const DigestAdmin = lazy(() => import("./pages/DigestAdmin"));
const Report = lazy(() => import("./pages/Report"));
const PulseMonthly = lazy(() => import("./pages/PulseMonthly"));
const Business = lazy(() => import("./pages/Business"));
const Refill = lazy(() => import("./pages/Refill"));
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import SiteFooter from "./components/SiteFooter";
import VoteBanner from "./components/VoteBanner";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  /* Jump, never glide. A smooth scroll runs while the next page is still
     mounting, so the viewport slides over content whose height is changing -
     that is what read as the page shaking. */
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <main style={{ minHeight: "100vh" }}>
        <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/search" element={<Search />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/consultant" element={<Consultant />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/pay" element={<Pay />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refill" element={<Refill />} />
          <Route path="/pulse" element={<Pulse />} />
          <Route path="/pulse/bulletin" element={<PulseBulletin />} />
          <Route path="/pulse/monthly" element={<PulseMonthly />} />
          <Route path="/pulse/ack" element={<PulseAck />} />
          <Route path="/report" element={<Report />} />
          <Route path="/business" element={<Business />} />
          <Route path="/dashboard/consultant" element={<ProtectedRoute><ConsultantAdmin /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
          <Route path="/admin/pulse" element={<AdminRoute><PulseAdmin /></AdminRoute>} />
          <Route path="/admin/digest" element={<AdminRoute><DigestAdmin /></AdminRoute>} />
          <Route path="/admin/campaigns" element={<AdminRoute><CampaignAdmin /></AdminRoute>} />
          <Route path="/admin/delivery" element={<ProtectedRoute><DeliveryAdmin /></ProtectedRoute>} />
          <Route path="/admin/whatsapp" element={<AdminRoute><WhatsAppWebhookAdmin /></AdminRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Index /></ProtectedRoute>} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
    </main>
  );
};

const PWAInstallBanner = () => {
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) return;
    if ((window.navigator as any).standalone === true) return;

    const handler = (e: any) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShow(true);
    };
    window.addEventListener("beforeinstallprompt", handler);

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIOS) {
      setTimeout(() => setShow(true), 4000);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") setShow(false);
  };

  const handleDismiss = () => {
    setShow(false);
    sessionStorage.setItem("pwa-banner-hidden", "1");
  };

  if (!show) return null;
  if (sessionStorage.getItem("pwa-banner-hidden") === "1") return null;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9999,
        background: "#0f172a", padding: "16px 20px",
        paddingBottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
        display: "flex", alignItems: "center", gap: "12px",
        boxShadow: "0 -4px 32px rgba(0,0,0,0.5)",
        borderTop: "1px solid rgba(16,185,129,0.3)",
      }}
    >
      <div style={{
        width: 44, height: 44, background: "#10b981", borderRadius: 12,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, boxShadow: "0 4px 16px rgba(16,185,129,0.4)",
      }}>
        <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
          <path d="M12 2C8 2 5 5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-4-3-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
        </svg>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: "white", fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>
          Add ChekaMeds to your phone
        </div>
        <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 2 }}>
          {isIOS
            ? "Tap Share → Add to Home Screen"
            : "Find medicine instantly — works like a native app"}
        </div>
      </div>
      {!isIOS && installPrompt && (
        <button
          onClick={handleInstall}
          style={{
            background: "#10b981", color: "white", border: "none",
            borderRadius: 10, padding: "10px 16px", fontSize: 13,
            fontWeight: 800, cursor: "pointer", flexShrink: 0,
            boxShadow: "0 2px 12px rgba(16,185,129,0.4)",
          }}
        >
          Install
        </button>
      )}
      <button
        onClick={handleDismiss}
        style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 4, flexShrink: 0 }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </motion.div>
  );
};

const RouteFallback = () => (
  <div style={{ minHeight: "60vh", display: "grid", placeItems: "center", background: "#050a08" }} aria-live="polite">
    <span style={{ width: 26, height: 26, borderRadius: "50%", border: "2px solid rgba(41,242,154,.25)", borderTopColor: "#29f29a", animation: "cmspin .7s linear infinite" }} />
    <style>{"@keyframes cmspin{to{transform:rotate(360deg)}}"}</style>
  </div>
);

const NO_FOOTER = ["/admin", "/dashboard", "/scanner", "/login", "/register", "/reset-password", "/pulse/bulletin", "/pulse/ack", "/pulse/monthly", "/report", "/business"];
const isPublicPath = (pathname: string) =>
  !NO_FOOTER.some((p) => pathname === p || pathname.startsWith(p + "/"));

const PublicFooter = () => {
  const { pathname } = useLocation();
  if (!isPublicPath(pathname)) return null;
  return <SiteFooter />;
};

const PublicVoteBanner = () => {
  const { pathname } = useLocation();
  if (!isPublicPath(pathname)) return null;
  return <VoteBanner />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <PublicVoteBanner />
        <AnimatedRoutes />
        <PublicFooter />
        <AnimatePresence>
          <PWAInstallBanner />
        </AnimatePresence>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
