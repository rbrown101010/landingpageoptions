import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPagesList from "./pages/LandingPagesList";
import LandingOption1 from "./pages/LandingOption1";
import LandingOption2 from "./pages/LandingOption2";
import LandingOption3 from "./pages/LandingOption3";
import LandingOption4 from "./pages/LandingOption4";
import LandingOption5 from "./pages/LandingOption5";
import LandingOption6 from "./pages/LandingOption6";
import LandingOption7 from "./pages/LandingOption7";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPagesList />} />
          <Route path="/landing/option-1" element={<LandingOption1 />} />
          <Route path="/landing/option-2" element={<LandingOption2 />} />
          <Route path="/landing/option-3" element={<LandingOption3 />} />
          <Route path="/landing/option-4" element={<LandingOption4 />} />
          <Route path="/landing/option-5" element={<LandingOption5 />} />
          <Route path="/landing/option-6" element={<LandingOption6 />} />
          <Route path="/landing/option-7" element={<LandingOption7 />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
