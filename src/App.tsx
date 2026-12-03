import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { ServicePage } from "./pages/ServicePage";
import { SERVICES } from "./content/services";

const queryClient = new QueryClient();

// Routes are shared with the build-time prerender (src/entry-server.tsx), which wraps them in a StaticRouter.
export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    {SERVICES.map((service) => (
      <Route key={service.path} path={service.path} element={<ServicePage service={service} />} />
    ))}
    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
    <Analytics />
  </AppProviders>
);

export default App;
