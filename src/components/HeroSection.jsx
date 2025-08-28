import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, TrendingUp } from "lucide-react";
import { useState } from "react";
import heroImage from "@/assets/hero-cooking.jpeg";

export function HeroSection({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const popularSearches = ["Pasta", "Desserts", "Quick meals", "Vegetarian"];

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Cooking ingredients"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Discover Amazing
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-600">
            Recipes
          </span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
          Share your culinary creations and discover thousands of delicious
          recipes from home cooks around the world
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex max-w-2xl mx-auto gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="What would you like to cook today?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg bg-white/95 backdrop-blur border-0 focus:ring-2 focus:ring-primary"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="px-8 py-4 text-lg bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 border-0"
            >
              Search
            </Button>
          </div>
        </form>

        {/* Popular Searches */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="flex items-center gap-2 text-white/80 mr-4">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm">Popular:</span>
          </div>
          {popularSearches.map((term) => (
            <Button
              key={term}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30 hover:text-white"
              onClick={() => onSearch?.(term)}
            >
              {term}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
