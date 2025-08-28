import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Heart, Plus, Menu, LogOut, Settings, ChevronDown, BookOpen, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// API service functions
const apiService = {
  // Register a new user
  register: async (userData) => {
    const response = await fetch('http://localhost:8080/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    
    return response.json();
  },

  // Login user
  login: async (credentials) => {
    const response = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    
    return response.json();
  },

  // Get current user profile
  getProfile: async (token) => {
    const response = await fetch('http://localhost:8080/api/users/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch profile');
    }
    
    return response.json();
  },

  // Add a new recipe
  addRecipe: async (recipeData, token) => {
    const response = await fetch('http://localhost:8080/api/recipes', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recipeData),
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    
    return response.json();
  },
};

export function Header({ onSearch, user, onLogin, onLogout }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [authForm, setAuthForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch?.(value);
  };

  const navigateTo = (path) => {
    navigate(path);
    setShowProfileDropdown(false);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    onLogout();
    setShowProfileDropdown(false);
    setIsMobileMenuOpen(false);
  };

  const handleAuthInputChange = (e) => {
    const { name, value } = e.target;
    setAuthForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    // Basic validation
    if (authForm.password !== authForm.confirmPassword) {
      setAuthError("Passwords don't match");
      setAuthLoading(false);
      return;
    }

    try {
      const userData = {
        username: authForm.username,
        email: authForm.email,
        password: authForm.password
      };

      const response = await apiService.register(userData);
      
      // Store token in localStorage
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      // Update app state
      onLogin(response.user, response.token);
      
      // Close modal and reset form
      setShowRegisterModal(false);
      setAuthForm({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
      
      // Navigate to add recipe page
      navigateTo('/add-recipe');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    try {
      const credentials = {
        username: authForm.username,
        password: authForm.password
      };

      const response = await apiService.login(credentials);
      
      // Store token in localStorage
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      // Update app state
      onLogin(response.user, response.token);
      
      // Close modal and reset form
      setShowLoginModal(false);
      setAuthForm({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
      
      // Navigate to add recipe page
      navigateTo('/add-recipe');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const openLoginModal = () => {
    setShowLoginModal(true);
    setShowRegisterModal(false);
    setAuthError('');
  };

  const openRegisterModal = () => {
    setShowRegisterModal(true);
    setShowLoginModal(false);
    setAuthError('');
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center">
            {/* Logo with click to home */}
            <div 
              className="flex items-center gap-2 mr-8 cursor-pointer"
              onClick={() => navigateTo('/')}
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <span className="font-bold text-lg text-white">C</span>
              </div>
              <span className="font-bold text-xl text-orange-600">ChefWao Recipe</span>
            </div>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-grow max-w-lg">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search recipes..."
                  value={searchQuery}
                  onChange={handleInputChange}
                  className="pl-10 pr-4 py-2 w-full"
                />
              </div>
            </form>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2 ml-auto">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                onClick={() => navigateTo('/favorites')}
              >
                <Heart className="h-4 w-4 mr-2" />
                Favorites
              </Button>
              
              {user ? (
                <>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                    onClick={() => navigateTo('/add-recipe')}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Recipe
                  </Button>
                  
                  {/* Enhanced Profile Button with User Info */}
                  <div className="relative" ref={dropdownRef}>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-gray-700 hover:text-orange-600 hover:bg-orange-50 flex items-center gap-2 pl-2 pr-3"
                      onClick={() => setShowProfileDropdown(prev => !prev)}
                    >
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
                        {user.username?.charAt(0) || 'U'}
                      </div>
                      <span className="hidden lg:block text-sm font-medium">{user.username}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${showProfileDropdown ? 'rotate-180' : ''}`} />
                    </Button>

                    {/* Enhanced Profile Dropdown */}
                    {showProfileDropdown && (
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border z-50 overflow-hidden">
                        {/* User info section */}
                        <div className="p-4 border-b">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-lg font-medium">
                              {user.username?.charAt(0) || 'U'}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{user.username}</h3>
                              <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                          </div>
                        </div>

                        {/* Navigation links */}
                        <div className="py-2">
                          <button
                            onClick={() => navigateTo('/profile')}
                            className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <User className="h-4 w-4 mr-3 text-gray-500" />
                            Your Profile
                          </button>
                          <button
                            onClick={() => navigateTo('/my-recipes')}
                            className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <BookOpen className="h-4 w-4 mr-3 text-gray-500" />
                            My Recipes
                          </button>
                        </div>

                        <div className="py-2 border-t">
                          <button
                            onClick={() => navigateTo('/settings')}
                            className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <Settings className="h-4 w-4 mr-3 text-gray-500" />
                            Settings
                          </button>
                        </div>

                        {/* Logout section */}
                        <div className="py-2 border-t">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <LogOut className="h-4 w-4 mr-3 text-gray-500" />
                            Sign out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <Button 
                  variant="default" 
                  size="sm" 
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                  onClick={openLoginModal}
                >
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="md:hidden ml-auto"
              onClick={() => setIsMobileMenuOpen(prev => !prev)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={handleInputChange}
                className="pl-10 pr-4 py-2 w-full"
              />
            </div>
          </form>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 p-4 bg-white border rounded-lg space-y-2">
              <Button 
                variant="ghost" 
                className="w-full justify-start text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                onClick={() => navigateTo('/favorites')}
              >
                <Heart className="h-4 w-4 mr-2" />
                Favorites
              </Button>
              
              {user ? (
                <>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                    onClick={() => navigateTo('/add-recipe')}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Recipe
                  </Button>
                  
                  {/* Mobile Profile Section */}
                  <div className="pt-2 border-t mt-2">
                    <div className="flex items-center gap-3 mb-3 px-2">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-medium">
                        {user.username?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{user.username}</h3>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                      onClick={() => navigateTo('/profile')}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                      onClick={() => navigateTo('/my-recipes')}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      My Recipes
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                      onClick={() => navigateTo('/settings')}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </Button>
                  </div>
                </>
              ) : (
                <div className="pt-2 border-t mt-2">
                  <Button 
                    variant="default" 
                    className="w-full justify-center bg-orange-500 hover:bg-orange-600 text-white mb-2"
                    onClick={openLoginModal}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Login
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-center"
                    onClick={openRegisterModal}
                  >
                    Create Account
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Login to ChefWao</h2>
              <p className="text-gray-600 mb-6">Enter your credentials to access your account</p>
              
              {authError && (
                <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm">
                  {authError}
                </div>
              )}
              
              <form onSubmit={handleLogin}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="login-username" className="block text-sm font-medium text-gray-700 mb-1">
                      Username
                    </label>
                    <Input
                      id="login-username"
                      name="username"
                      type="text"
                      required
                      value={authForm.username}
                      onChange={handleAuthInputChange}
                      className="w-full"
                      placeholder="Enter your username"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <Input
                      id="login-password"
                      name="password"
                      type="password"
                      required
                      value={authForm.password}
                      onChange={handleAuthInputChange}
                      className="w-full"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between items-center">
                  <button
                    type="button"
                    className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                    onClick={openRegisterModal}
                  >
                    Don't have an account? Sign up
                  </button>
                  
                  <Button 
                    type="submit" 
                    disabled={authLoading}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    {authLoading ? 'Logging in...' : 'Login'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Create an Account</h2>
              <p className="text-gray-600 mb-6">Join ChefWao to save and share your recipes</p>
              
              {authError && (
                <div className="bg-red-50 text-red-700 p-3 rounded-md mb-4 text-sm">
                  {authError}
                </div>
              )}
              
              <form onSubmit={handleRegister}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="register-username" className="block text-sm font-medium text-gray-700 mb-1">
                      Username
                    </label>
                    <Input
                      id="register-username"
                      name="username"
                      type="text"
                      required
                      value={authForm.username}
                      onChange={handleAuthInputChange}
                      className="w-full"
                      placeholder="Choose a username"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="register-email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <Input
                      id="register-email"
                      name="email"
                      type="email"
                      required
                      value={authForm.email}
                      onChange={handleAuthInputChange}
                      className="w-full"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="register-password" className="block text-sm font-medium text-gray-700 mb-1">
                      Password
                    </label>
                    <Input
                      id="register-password"
                      name="password"
                      type="password"
                      required
                      value={authForm.password}
                      onChange={handleAuthInputChange}
                      className="w-full"
                      placeholder="Create a password"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="register-confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                      Confirm Password
                    </label>
                    <Input
                      id="register-confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      value={authForm.confirmPassword}
                      onChange={handleAuthInputChange}
                      className="w-full"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between items-center">
                  <button
                    type="button"
                    className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                    onClick={openLoginModal}
                  >
                    Already have an account? Login
                  </button>
                  
                  <Button 
                    type="submit" 
                    disabled={authLoading}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    {authLoading ? 'Creating account...' : 'Sign up'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}