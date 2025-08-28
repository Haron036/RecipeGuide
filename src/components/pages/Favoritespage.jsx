import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { RecipeCard } from "@/components/RecipeCard";
import { Button } from "@/components/ui/button";
import { HeartOff } from "lucide-react";
import { recipeApi } from "@/services/api";

export default function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState(new Set());
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem("recipeFavorites") || "[]");
    const favoriteIds = new Set(savedFavorites.map(String)); // Ensure all IDs are strings
    setFavorites(favoriteIds);

    if (favoriteIds.size > 0) {
      loadFavoriteRecipes(favoriteIds);
    } else {
      setLoading(false);
    }
  }, []);

  const loadFavoriteRecipes = async (favoriteIds) => {
    try {
      setLoading(true);
      setError("");
      const allRecipes = await recipeApi.getRecipes();

      const filtered = allRecipes.filter((recipe) =>
        favoriteIds.has(recipe.id.toString())
      );

      setFavoriteRecipes(filtered);
    } catch (err) {
      console.error("Error loading favorite recipes:", err);
      setError("Failed to load favorite recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = (recipeId) => {
    const idStr = recipeId.toString();

    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(idStr)) {
        newFavorites.delete(idStr);
      } else {
        newFavorites.add(idStr);
      }

      localStorage.setItem("recipeFavorites", JSON.stringify(Array.from(newFavorites)));
      setFavoriteRecipes((prevRecipes) =>
        prevRecipes.filter((r) => r.id.toString() !== idStr)
      );

      return newFavorites;
    });
  };

  const handleSearch = (query) => {
    // Optional: Implement search within favorites
    console.log("Search in favorites:", query);
  };

  if (loading) {
    return (
      <Layout onSearch={handleSearch}>
        <div className="container mx-auto max-w-7xl px-4 py-16 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading your favorites...</p>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout onSearch={handleSearch}>
        <div className="container mx-auto max-w-7xl px-4 py-16 text-center text-red-500">
          <p>{error}</p>
          <Button
            onClick={() => window.location.reload()}
            className="mt-4 bg-orange-500 hover:bg-orange-600"
          >
            Try Again
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout onSearch={handleSearch}>
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Your Favorite Recipes</h1>
          <p className="text-muted-foreground">
            {favoriteRecipes.length} recipe{favoriteRecipes.length !== 1 ? "s" : ""} saved
          </p>
        </div>

        {favoriteRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                id={recipe.id}
                title={recipe.title}
                imageUrl={recipe.imageUrl}
                author={recipe.author}
                cookTime={recipe.cookTime}
                servings={recipe.servings}
                rating={recipe.rating}
                reviewCount={recipe.reviewCount}
                tags={recipe.tags}
                isFavorite={true}
                onToggleFavorite={handleToggleFavorite}
                onClick={() => navigate(`/recipes/${recipe.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <HeartOff className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">
              No favorites yet
            </h3>
            <p className="text-muted-foreground mb-6">
              Start saving your favorite recipes by clicking the heart icon
            </p>
            <Button
              onClick={() => navigate("/")}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Browse Recipes
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
