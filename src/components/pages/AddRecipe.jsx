// src/pages/AddRecipe.jsx
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { AddRecipeForm } from "../AddRecipeForm";
import { useNavigate } from "react-router-dom";

export default function AddRecipe() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleRecipeAdded = () => {
    console.log("Recipe added");
    // ✅ Always go home
    navigate("/");
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    console.log("Search:", query);
  };

  return (
    <Layout onSearch={handleSearch}>
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Add New Recipe</h1>
          <p className="text-muted-foreground">
            Share your culinary creation with the community
          </p>
        </div>

        <AddRecipeForm onRecipeAdded={handleRecipeAdded} />
      </div>
    </Layout>
  );
}
