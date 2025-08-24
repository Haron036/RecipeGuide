import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { RecipeCard } from "@/components/RecipeCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import pastaImage from "@/assets/pasta-dish.jpeg";
import cookiesImage from "@/assets/cookies.jpeg";
import saladImage from "@/assets/salad.jpeg";

// Mock data
const featuredRecipes = [
  {
    id: "1",
    title: "Homemade Pasta with Fresh Basil",
    image: pastaImage,
    author: " Romano",
    cookTime: 30,
    servings: 4,
    rating: 4.8,
    reviewCount: 124,
    tags: ["Italian", "Pasta", "Vegetarian"],
  },
  {
    id: "2",
    title: "Classic Chocolate Chip Cookies",
    image: cookiesImage,
    author: "Sarah ",
    cookTime: 25,
    servings: 24,
    rating: 4.9,
    reviewCount: 89,
    tags: ["Dessert", "Baking", "Sweet"],
  },
  {
    id: "3",
    title: "Fresh Garden Salad Bowl",
    image: saladImage,
    author: "Mercy Kyollo",
    cookTime: 15,
    servings: 2,
    rating: 4.6,
    reviewCount: 67,
    tags: ["Healthy", "Salad", "Quick"],
  },
];

const categories = [
  "All Recipes",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Desserts",
  "Quick Meals",
  "Healthy",
  "Vegetarian",
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All Recipes");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query) => {
    setSearchQuery(query);
    console.log("Searching for:", query);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />
      <HeroSection onSearch={handleSearch} />
      
      {/* Featured Recipes Section - MODIFIED */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Category Filter */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-6">Featured Recipes</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`cursor-pointer px-4 py-2 ${
                    selectedCategory === category 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-muted"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Recipe Grid - MODIFIED */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              {...recipe}
              onClick={() => console.log("Navigate to recipe:", recipe.id)}
            />
          ))}
          {/* Add more recipe cards by duplicating the featured ones */}
          {featuredRecipes.map((recipe) => (
            <RecipeCard
              key={`${recipe.id}-duplicate`}
              {...recipe}
              onClick={() => console.log("Navigate to recipe:", recipe.id)}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            Load More Recipes
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Join Our Cooking Community</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Recipes Shared</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Happy Cooks</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100K+</div>
              <div className="text-muted-foreground">Reviews & Ratings</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}