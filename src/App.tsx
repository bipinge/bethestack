import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import About from "./pages/About";
import ContactPage from "./pages/ContactPage";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCaseStudies from "./pages/admin/AdminCaseStudies";
import AdminCaseStudyForm from "./pages/admin/AdminCaseStudyForm";
import AdminSelectedWork from "./pages/admin/AdminSelectedWork";
import AdminSelectedWorkForm from "./pages/admin/AdminSelectedWorkForm";
import LinuxServerManagement from "./pages/LinuxServerManagement";
import HostingControlPanelManagement from "./pages/HostingControlPanelManagement";
import CmsInfrastructureManagement from "./pages/CmsInfrastructureManagement";
import BackupDisasterRecovery from "./pages/BackupDisasterRecovery";
import ServerMigrationOnboarding from "./pages/ServerMigrationOnboarding";
import Pricing from "./pages/Pricing";
import Process from "./pages/Process";
import FAQ from "./pages/FAQ";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import SLA from "./pages/SLA";
import Security from "./pages/Security";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // wait a frame so the target section is mounted
      const scroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      if (scroll()) return;
      const t = window.setTimeout(scroll, 120);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/case-studies" element={<AdminCaseStudies />} />
          <Route path="/admin/case-studies/:id" element={<AdminCaseStudyForm />} />
          <Route path="/admin/selected-work" element={<AdminSelectedWork />} />
          <Route path="/admin/selected-work/:id" element={<AdminSelectedWorkForm />} />
          <Route path="/linux-server-management" element={<LinuxServerManagement />} />
          <Route path="/hosting-control-panel-management" element={<HostingControlPanelManagement />} />
          <Route path="/cms-infrastructure-management" element={<CmsInfrastructureManagement />} />
          <Route path="/backup-disaster-recovery-management" element={<BackupDisasterRecovery />} />
          <Route path="/server-migration-onboarding" element={<ServerMigrationOnboarding />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/process" element={<Process />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/sla" element={<SLA />} />
          <Route path="/security" element={<Security />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
