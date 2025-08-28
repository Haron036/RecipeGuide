import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./components/pages/Index.jsx";
import NotFound from "./components/pages/NotFound.jsx";
import { Toaster } from "@/components/ui/sonner"; // Import from sonner
import Favorites from "./components/pages/Favoritespage.jsx";
import AddRecipe from "./components/pages/AddRecipe.jsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster /> {/* This is from sonner */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
           <Route path="/favorites" element={<Favorites />} />
           <Route path="/add-recipe" element={<AddRecipe/>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;