// src/components/RecipeCard.jsx
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, Heart, Image as ImageIcon } from "lucide-react";
import { recipeApi } from "@/services/api";

export function RecipeCard({
  id,
  title,
  imageUrl, // This is the image URL from backend
  author,
  cookTime,
  servings,
  rating,
  reviewCount,
  tags,
  onClick,
  isFavorite = false,
  onToggleFavorite
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite?.(id.toString());
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  // Get the correct image URL using the API utility
  const correctImageUrl = recipeApi.getImageUrl(imageUrl);

  return (
    <Card 
      className="group cursor-pointer overflow-hidden border-0 shadow-[var(--card-shadow)] hover:shadow-[var(--card-hover-shadow)] transition-all duration-300 hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden">
        {correctImageUrl && !imageError ? (
          <img
            src={correctImageUrl}
            alt={title}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
            <ImageIcon className="h-12 w-12 text-orange-400" />
          </div>
        )}
        
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 text-foreground">
            {tags?.[0] || 'Recipe'}
          </Badge>
        </div>
        
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
          <Star className="h-3 w-3 fill-primary text-primary" />
          <span className="text-xs font-medium">{rating?.toFixed(1) || '0.0'}</span>
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute bottom-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
        >
          <Heart 
            className={`h-4 w-4 ${
              isFavorite 
                ? 'fill-red-500 text-red-500' 
                : 'text-gray-600 hover:text-red-500'
            }`} 
          />
        </button>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-3">by {author}</p>
        
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{cookTime} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{servings} servings</span>
          </div>
          <span className="text-xs">({reviewCount || 0} reviews)</span>
        </div>
      </CardContent>
    </Card>
  );
}