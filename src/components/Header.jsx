import { Search, User, Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function Header({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
           {" "}
      <div className="container mx-auto px-4 py-4">
               {" "}
        {/* MODIFIED: flex-grow on search bar and justify-between removed from this parent div */}
               {" "}
        <div className="flex items-center">
                    {/* Logo */}         {" "}
          <div className="flex items-center gap-2 mr-8">
                       {" "}
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                           {" "}
              <span className="text-red font-bold text-lg">A</span>           {" "}
            </div>
                       {" "}
            <span className="font-bold text-xl">ChefWao Recipe</span>         {" "}
          </div>
                    {/* Search Bar - MODIFIED */}         {" "}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-grow max-w-lg"
          >
                       {" "}
            <div className="relative w-full">
                           {" "}
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                           {" "}
              <Input
                type="text"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full"
              />
                         {" "}
            </div>
                     {" "}
          </form>
                    {/* Navigation */}         {" "}
          <nav className="flex items-center gap-2 ml-auto">
                       {" "}
            <Button variant="ghost" size="sm" className="hidden sm:flex">
                            <Heart className="h-4 w-4 mr-2" />             
              Favorites            {" "}
            </Button>
                       {" "}
            <Button variant="ghost" size="sm">
                            <Plus className="h-4 w-4 mr-2" />              Add
              Recipe            {" "}
            </Button>
                       {" "}
            <Button variant="ghost" size="sm">
                            <User className="h-4 w-4 mr-2" />             
              Profile            {" "}
            </Button>
                     {" "}
          </nav>
                 {" "}
        </div>
                {/* Mobile Search */}       {" "}
        <form onSubmit={handleSearch} className="md:hidden mt-4">
                   {" "}
          <div className="relative">
                       {" "}
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                       {" "}
            <Input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-full"
            />
                     {" "}
          </div>
                 {" "}
        </form>
             {" "}
      </div>
         {" "}
    </header>
  );
}
