// src/components/AddRecipeForm.jsx
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, X, Upload, Image as ImageIcon, Trash2 } from "lucide-react";
import { recipeApi } from "@/services/api";

export function AddRecipeForm({ onRecipeAdded }) {
  const [formData, setFormData] = useState({
    title: "",
    cookTime: "",
    servings: "",
    ingredients: [""],
    instructions: "",
    tags: "",
    category: ""
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setUploadError("");
      if (!file.type.startsWith('image/')) throw new Error('Please select a valid image file');
      if (file.size > 5 * 1024 * 1024) throw new Error('Image size must be less than 5MB');

      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    } catch (error) {
      setUploadError(error.message);
      setImageFile(null);
      setImagePreview("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    setUploadError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleIngredientChange = (index, value) => {
    const newIngredients = [...formData.ingredients];
    newIngredients[index] = value;
    setFormData(prev => ({ ...prev, ingredients: newIngredients }));
  };

  const addIngredient = () => setFormData(prev => ({ ...prev, ingredients: [...prev.ingredients, ""] }));
  const removeIngredient = (index) => {
    if (formData.ingredients.length > 1) {
      const newIngredients = formData.ingredients.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, ingredients: newIngredients }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setUploadError("");

    try {
      if (!formData.title.trim()) throw new Error('Title is required');
      if (!formData.cookTime) throw new Error('Cook time is required');
      if (!formData.servings) throw new Error('Servings are required');
      if (!formData.instructions.trim()) throw new Error('Instructions are required');
      if (!formData.category.trim()) throw new Error('Category is required');
      if (!imageFile) throw new Error('Recipe image is required');

      const validIngredients = formData.ingredients.filter(i => i.trim() !== "");
      if (validIngredients.length === 0) throw new Error('At least one ingredient is required');

      // Call API without sending 'author'
      const newRecipe = await recipeApi.createRecipe(formData, imageFile);

      setFormData({
        title: "",
        cookTime: "",
        servings: "",
        ingredients: [""],
        instructions: "",
        tags: "",
        category: ""
      });
      removeImage();

      onRecipeAdded?.(newRecipe);
      alert('Recipe added successfully!');
    } catch (error) {
      console.error('Error adding recipe:', error);
      setUploadError(error.message || 'Failed to add recipe. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerFileInput = () => { if (fileInputRef.current) fileInputRef.current.click(); };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-orange-600">Add New Recipe</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Image Upload */}
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-2">Recipe Image *</label>
            <div className="flex flex-col items-center space-y-4">
              {imagePreview ? (
                <div className="relative">
                  <img src={imagePreview} alt="Preview" className="w-64 h-48 object-cover rounded-lg border-2 border-orange-200" />
                  <button type="button" onClick={removeImage} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-orange-300 rounded-lg p-8 text-center w-64">
                  <ImageIcon className="h-12 w-12 text-orange-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Upload recipe image</p>
                </div>
              )}

              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              <Button type="button" variant="outline" onClick={triggerFileInput}>
                <Upload className="h-4 w-4 mr-2" />
                {imagePreview ? 'Change Image' : 'Select Image'}
              </Button>

              {uploadError && <p className="text-sm text-red-500">{uploadError}</p>}
              <p className="text-xs text-gray-500">Supported formats: JPEG, PNG, GIF, WEBP (max 5MB)</p>
            </div>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Recipe Title *</label>
                <Input name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g., Chocolate Chip Cookies" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Cook Time (min) *</label>
                  <Input name="cookTime" type="number" value={formData.cookTime} onChange={handleInputChange} placeholder="30" min="1" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Servings *</label>
                  <Input name="servings" type="number" value={formData.servings} onChange={handleInputChange} placeholder="4" min="1" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <Input name="category" value={formData.category} onChange={handleInputChange} placeholder="Desserts, Dinner, Breakfast" required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
                <Input name="tags" value={formData.tags} onChange={handleInputChange} placeholder="Dessert, Sweet, Baking" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Ingredients *</label>
                {formData.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <Input value={ingredient} onChange={(e) => handleIngredientChange(index, e.target.value)} placeholder={`Ingredient ${index + 1}`} required={index === 0} />
                    {formData.ingredients.length > 1 && (
                      <Button type="button" variant="outline" size="icon" onClick={() => removeIngredient(index)}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={addIngredient}>
                  <Plus className="h-4 w-4 mr-2" /> Add Ingredient
                </Button>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Instructions *</label>
                <Textarea name="instructions" value={formData.instructions} onChange={handleInputChange} placeholder="Step-by-step instructions..." rows={6} required />
              </div>
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50">
            {isSubmitting ? "Adding Recipe..." : "Add Recipe"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
