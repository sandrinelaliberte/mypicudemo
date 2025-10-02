import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ChatBox } from "@/components/ChatBox";
import Index from "./pages/Index";
import Optibrain from "./pages/Optibrain";
import Optistats from "./pages/Optistats";
import Optilungs from "./pages/Optilungs";
import Optiheart from "./pages/Optiheart";
import NotFound from "./pages/Error page";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <ChatBox />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/optibrain" element={<Optibrain />} />
        <Route path="/optistats" element={<Optistats />} />
        <Route path="/optilungs" element={<Optilungs />} />
        <Route path="/optiheart" element={<Optiheart />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
);

export default App;
