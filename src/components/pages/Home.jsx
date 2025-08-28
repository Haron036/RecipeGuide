// src/components/pages/Index.jsx
import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { HeroSection } from "@/components/HeroSection";
import { RecipeCard } from "@/components/RecipeCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { recipeApi, handleApiError } from "@/services/api";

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
  const [visibleRecipes, setVisibleRecipes] = useState(6);
  const [favorites, setFavorites] = useState(new Set());
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Remove user state and login/logout handlers - they're now in Layout

  // Load recipes from backend
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const recipesData = await recipeApi.getRecipes();
        setRecipes(recipesData);
      } catch (error) {
        console.error('Error fetching recipes:', error);
        setError('Failed to load recipes. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();

    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('recipeFavorites');
    if (savedFavorites) {
      setFavorites(new Set(JSON.parse(savedFavorites)));
    }
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('recipeFavorites', JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (query.trim()) {
      try {
        setLoading(true);
        const searchResults = await recipeApi.searchRecipes(query);
        setRecipes(searchResults);
      } catch (error) {
        console.error('Error searching recipes:', error);
        setError('Search failed. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      // If search query is empty, reload all recipes
      const fetchRecipes = async () => {
        try {
          setLoading(true);
          const recipesData = await recipeApi.getRecipes();
          setRecipes(recipesData);
        } catch (error) {
          console.error('Error fetching recipes:', error);
          setError('Failed to load recipes. Please try again later.');
        } finally {
          setLoading(false);
        }
      };
      fetchRecipes();
    }
  };

  const handleToggleFavorite = (recipeId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(recipeId)) {
        newFavorites.delete(recipeId);
      } else {
        newFavorites.add(recipeId);
      }
      return newFavorites;
    });
  };

  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    setVisibleRecipes(6);

    if (category === "All Recipes") {
      try {
        setLoading(true);
        const recipesData = await recipeApi.getRecipes();
        setRecipes(recipesData);
      } catch (error) {
        console.error('Error fetching recipes:', error);
        setError('Failed to load recipes. Please try again later.');
      } finally {
        setLoading(false);
      }
    } else {
      try {
        setLoading(true);
        const categoryRecipes = await recipeApi.getRecipesByCategory(category);
        setRecipes(categoryRecipes);
      } catch (error) {
        console.error('Error fetching category recipes:', error);
        setError('Failed to load category recipes. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = searchQuery === "" ||
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (recipe.tags && recipe.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      ));

    return matchesSearch;
  });

  const recipesToShow = filteredRecipes.slice(0, visibleRecipes);

  const loadMore = () => {
    setVisibleRecipes((prev) => prev + 6);
  };

  if (loading) {
    return (
      <Layout onSearch={handleSearch}>
        <div className="container mx-auto max-w-7xl px-4 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading recipes...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout onSearch={handleSearch}>
        <div className="container mx-auto max-w-7xl px-4 py-16">
          <div className="text-center text-red-500">
            <p>{error}</p>
            <Button
              onClick={() => window.location.reload()}
              className="mt-4 bg-orange-500 hover:bg-orange-600"
            >
              Try Again
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout onSearch={handleSearch}>
      <HeroSection onSearch={handleSearch} />

      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-6">Featured Recipes</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "orange" : "orangeOutline"}
                  className="px-4 py-2 cursor-pointer"
                  onClick={() => handleCategorySelect(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {recipes.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-muted-foreground">
                No recipes found yet. Be the first to add one!
              </h3>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                {recipesToShow.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    {...recipe}
                    isFavorite={favorites.has(recipe.id.toString())}
                    onToggleFavorite={handleToggleFavorite}
                    onClick={() => console.log("Navigate to recipe:", recipe.id)}
                  />
                ))}
              </div>

              {visibleRecipes < filteredRecipes.length && (
                <div className="text-center">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                    onClick={loadMore}
                  >
                    Load More Recipes
                  </Button>
                </div>
              )}
            </>
          )}

          {filteredRecipes.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-muted-foreground">
                No recipes found for "{searchQuery}"
              </h3>
              <Button
                variant="outline"
                className="mt-4 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white"
                onClick={() => {
                  setSelectedCategory("All Recipes");
                  setSearchQuery("");
                  handleSearch("");
                }}
              >
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Join Our Cooking Community</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">{recipes.length}+</div>
              <div className="text-muted-foreground">Recipes Shared</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">50K+</div>
              <div className="text-muted-foreground">Happy Cooks</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">100K+</div>
              <div className="text-muted-foreground">Reviews & Ratings</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}