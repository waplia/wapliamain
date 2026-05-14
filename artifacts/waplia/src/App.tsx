import { Suspense, lazy, useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { MotionConfig } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { HelmetProvider } from "react-helmet-async";
import { RouteSkeleton } from "@/components/primitives/RouteSkeleton";
import { Layout } from "@/components/layout/Layout";

const Home = lazy(() => import("@/pages/Home"));
const Services = lazy(() => import("@/pages/Services"));
const ServiceDetail = lazy(() => import("@/pages/ServiceDetail"));
const Industries = lazy(() => import("@/pages/Industries"));
const IndustryDetail = lazy(() => import("@/pages/IndustryDetail"));
const TrendingSolutions = lazy(() => import("@/pages/TrendingSolutions"));
const TrendingDetail = lazy(() => import("@/pages/TrendingDetail"));
const HireDevelopers = lazy(() => import("@/pages/HireDevelopers"));
const HireDetail = lazy(() => import("@/pages/HireDetail"));
const About = lazy(() => import("@/pages/About"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const Contact = lazy(() => import("@/pages/Contact"));
const Career = lazy(() => import("@/pages/Career"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const PortfolioDetail = lazy(() => import("@/pages/PortfolioDetail"));
const PrivacyPolicy = lazy(() => import("@/pages/legal/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("@/pages/legal/TermsAndConditions"));
const RefundPolicy = lazy(() => import("@/pages/legal/RefundPolicy"));
const Disclaimer = lazy(() => import("@/pages/legal/Disclaimer"));
const CookiePolicy = lazy(() => import("@/pages/legal/CookiePolicy"));
const NotFound = lazy(() => import("@/pages/not-found"));
const AdminApp = lazy(() => import("@/admin/AdminApp"));

const queryClient = new QueryClient();

/**
 * Legacy `/careers` URL handler. The canonical career page is `/career`.
 * Server-side this should be a 301 (see `src/data/redirects.ts` and
 * `SEO_MIGRATION_AUDIT.md`); on the SPA we replace history client-side
 * so neither the user nor crawlers running JS see `/careers` indexed.
 */
function CareersRedirect() {
  const [, navigate] = useLocation();
  useEffect(() => {
    navigate("/career", { replace: true });
  }, [navigate]);
  return null;
}

function PublicRouter() {
  return (
    <Suspense fallback={<RouteSkeleton />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/services/:slug" component={ServiceDetail} />
        <Route path="/industries" component={Industries} />
        <Route path="/industries/:slug" component={IndustryDetail} />
        <Route path="/trending-solutions" component={TrendingSolutions} />
        <Route path="/trending-solutions/:slug" component={TrendingDetail} />
        <Route path="/hire-developers" component={HireDevelopers} />
        <Route path="/hire/:slug" component={HireDetail} />
        <Route path="/about" component={About} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/portfolio/:slug" component={PortfolioDetail} />
        <Route path="/contact" component={Contact} />
        <Route path="/career" component={Career} />
        <Route path="/careers" component={CareersRedirect} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-and-conditions" component={TermsAndConditions} />
        <Route path="/refund-policy" component={RefundPolicy} />
        <Route path="/disclaimer" component={Disclaimer} />
        <Route path="/cookie-policy" component={CookiePolicy} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

/**
 * Top-level router: the admin SPA lives at /admin/* and bypasses the public
 * Layout (header / footer) entirely. All other routes render inside Layout.
 */
function RootRouter() {
  const [location] = useLocation();
  if (location === "/khandelwalservicemain" || location.startsWith("/khandelwalservicemain/")) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">Loading admin…</div>}>
        <AdminApp />
      </Suspense>
    );
  }
  return (
    <Layout>
      <PublicRouter />
    </Layout>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <MotionConfig reducedMotion="user">
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <RootRouter />
              </WouterRouter>
              <Toaster />
            </MotionConfig>
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
