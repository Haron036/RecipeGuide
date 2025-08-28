// src/services/api.js
const API_BASE_URL = 'http://localhost:8080/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Network response was not ok');
  }
  return response.json();
};

// Utility to get auth header
const authHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const recipeApi = {
  // Create recipe with image upload
  createRecipe: async (recipeData, imageFile) => {
    const formData = new FormData();

    formData.append('title', recipeData.title);
    formData.append('cookTime', parseInt(recipeData.cookTime));
    formData.append('servings', parseInt(recipeData.servings));
    formData.append('instructions', recipeData.instructions);
    formData.append('category', recipeData.category);

    recipeData.ingredients
      .filter((ing) => ing.trim() !== '')
      .forEach((ingredient) => {
        formData.append('ingredients', ingredient);
      });

    if (recipeData.tags && recipeData.tags.trim() !== '') {
      recipeData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag !== '')
        .forEach((tag) => {
          formData.append('tags', tag);
        });
    }

    if (imageFile) {
      formData.append('image', imageFile);
    }

    const response = await fetch(`${API_BASE_URL}/recipes`, {
      method: 'POST',
      headers: {
        ...authHeader(), // ✅ token included
      },
      body: formData,
    });

    return handleResponse(response);
  },

  // Get all recipes
  getRecipes: async () => {
    const response = await fetch(`${API_BASE_URL}/recipes`);
    return handleResponse(response);
  },

  // Get recipe by ID
  getRecipeById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}`);
    return handleResponse(response);
  },

  // Search recipes
  searchRecipes: async (query) => {
    const response = await fetch(
      `${API_BASE_URL}/recipes/search?q=${encodeURIComponent(query)}`
    );
    return handleResponse(response);
  },

  // Get recipes by category
  getRecipesByCategory: async (category) => {
    const response = await fetch(
      `${API_BASE_URL}/recipes/category/${encodeURIComponent(category)}`
    );
    return handleResponse(response);
  },

  // Get all categories
  getCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/recipes/categories`);
    return handleResponse(response);
  },

  // Delete recipe
  deleteRecipe: async (id) => {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}`, {
      method: 'DELETE',
      headers: {
        ...authHeader(), // ✅ token included
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Network response was not ok');
    }

    if (response.status === 204) {
      return null;
    }

    return handleResponse(response);
  },

  // Update recipe
  updateRecipe: async (id, recipeData, imageFile) => {
    const formData = new FormData();

    formData.append('title', recipeData.title);
    formData.append('cookTime', parseInt(recipeData.cookTime));
    formData.append('servings', parseInt(recipeData.servings));
    formData.append('instructions', recipeData.instructions);
    formData.append('category', recipeData.category);

    recipeData.ingredients
      .filter((ing) => ing.trim() !== '')
      .forEach((ingredient) => {
        formData.append('ingredients', ingredient);
      });

    if (recipeData.tags && recipeData.tags.length > 0) {
      recipeData.tags.forEach((tag) => {
        formData.append('tags', tag);
      });
    } else if (
      typeof recipeData.tags === 'string' &&
      recipeData.tags.trim() !== ''
    ) {
      recipeData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag !== '')
        .forEach((tag) => {
          formData.append('tags', tag);
        });
    }

    if (imageFile) {
      formData.append('image', imageFile);
    }

    const response = await fetch(`${API_BASE_URL}/recipes/${id}`, {
      method: 'PUT',
      headers: {
        ...authHeader(), // ✅ token included
      },
      body: formData,
    });

    return handleResponse(response);
  },

  // Get image URL
  getImageUrl: (imageUrl) => {
    if (!imageUrl) return '';

    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }

    if (imageUrl.startsWith('/')) {
      if (imageUrl.startsWith('/api/recipes/images/')) {
        return `http://localhost:8080${imageUrl}`;
      }
      if (imageUrl.startsWith('/api/images/')) {
        return `http://localhost:8080${imageUrl.replace(
          '/api/images/',
          '/api/recipes/images/'
        )}`;
      }
      return `http://localhost:8080${imageUrl}`;
    }

    return `${API_BASE_URL}/recipes/images/${imageUrl}`;
  },
};

// Error handling utility
export const handleApiError = (error) => {
  console.error('API Error:', error);
  throw new Error(error.message || 'Something went wrong. Please try again.');
};
