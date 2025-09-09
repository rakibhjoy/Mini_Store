import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import FilterSidebar from './components/FilterSidebar';
import ProductGrid from './components/ProductGrid';
import SortControls from './components/SortControls';
import ActiveFilters from './components/ActiveFilters';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';
import Button from '../../components/ui/Button';


const ProductCatalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cartCount, setCartCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');

  // Filter and search states
  const [filters, setFilters] = useState({
    category: searchParams?.get('category') || 'all',
    brands: [],
    minRating: null,
    minPrice: 0,
    maxPrice: 1000
  });
  
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('search') || '');
  const [sortBy, setSortBy] = useState('relevance');

  // Mock products data
  const mockProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      category: "electronics",
      brand: "apple",
      price: 1199,
      originalPrice: 1299,
      rating: 4.8,
      reviewCount: 2847,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      stock: 15,
      isNew: true
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      category: "electronics",
      brand: "samsung",
      price: 1099,
      originalPrice: 1199,
      rating: 4.7,
      reviewCount: 1923,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      stock: 8,
      isNew: false
    },
    {
      id: 3,
      name: "Nike Air Max 270",
      category: "clothing",
      brand: "nike",
      price: 150,
      originalPrice: 180,
      rating: 4.5,
      reviewCount: 856,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      stock: 25,
      isNew: false
    },
    {
      id: 4,
      name: "MacBook Air M2",
      category: "electronics",
      brand: "apple",
      price: 1099,
      originalPrice: null,
      rating: 4.9,
      reviewCount: 3421,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
      stock: 12,
      isNew: true
    },
    {
      id: 5,
      name: "Adidas Ultraboost 22",
      category: "clothing",
      brand: "adidas",
      price: 180,
      originalPrice: 200,
      rating: 4.6,
      reviewCount: 1247,
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
      stock: 0,
      isNew: false
    },
    {
      id: 6,
      name: "Sony WH-1000XM5",
      category: "electronics",
      brand: "sony",
      price: 399,
      originalPrice: 449,
      rating: 4.8,
      reviewCount: 2156,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      stock: 18,
      isNew: false
    },
    {
      id: 7,
      name: "iPad Pro 12.9\"",
      category: "electronics",
      brand: "apple",
      price: 1099,
      originalPrice: null,
      rating: 4.7,
      reviewCount: 1834,
      image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
      stock: 7,
      isNew: true
    },
    {
      id: 8,
      name: "Dell XPS 13",
      category: "electronics",
      brand: "dell",
      price: 999,
      originalPrice: 1199,
      rating: 4.4,
      reviewCount: 967,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
      stock: 14,
      isNew: false
    },
    {
      id: 9,
      name: "Canon EOS R5",
      category: "electronics",
      brand: "canon",
      price: 3899,
      originalPrice: null,
      rating: 4.9,
      reviewCount: 542,
      image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400",
      stock: 3,
      isNew: false
    },
    {
      id: 10,
      name: "Apple Watch Series 9",
      category: "electronics",
      brand: "apple",
      price: 399,
      originalPrice: 429,
      rating: 4.6,
      reviewCount: 2891,
      image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
      stock: 22,
      isNew: true
    },
    {
      id: 11,
      name: "LG OLED C3 55\"",
      category: "electronics",
      brand: "lg",
      price: 1499,
      originalPrice: 1799,
      rating: 4.8,
      reviewCount: 1456,
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400",
      stock: 6,
      isNew: false
    },
    {
      id: 12,
      name: "Organic Cotton T-Shirt",
      category: "clothing",
      brand: "uniqlo",
      price: 29,
      originalPrice: 39,
      rating: 4.3,
      reviewCount: 1823,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
      stock: 45,
      isNew: false
    }
  ];

  // Filter and sort products
  const getFilteredAndSortedProducts = () => {
    let filtered = [...mockProducts];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(product =>
        product?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        product?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        product?.brand?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply category filter
    if (filters?.category && filters?.category !== 'all') {
      filtered = filtered?.filter(product => product?.category === filters?.category);
    }

    // Apply brand filter
    if (filters?.brands && filters?.brands?.length > 0) {
      filtered = filtered?.filter(product => filters?.brands?.includes(product?.brand));
    }

    // Apply rating filter
    if (filters?.minRating) {
      filtered = filtered?.filter(product => product?.rating >= parseInt(filters?.minRating));
    }

    // Apply price range filter
    if (filters?.minPrice || filters?.maxPrice) {
      filtered = filtered?.filter(product => 
        product?.price >= (filters?.minPrice || 0) && 
        product?.price <= (filters?.maxPrice || 1000)
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-high':
        filtered?.sort((a, b) => b?.price - a?.price);
        break;
      case 'rating':
        filtered?.sort((a, b) => b?.rating - a?.rating);
        break;
      case 'newest':
        filtered?.sort((a, b) => b?.isNew - a?.isNew);
        break;
      case 'name':
        filtered?.sort((a, b) => a?.name?.localeCompare(b?.name));
        break;
      default:
        // relevance - keep original order
        break;
    }

    return filtered;
  };

  const filteredProducts = getFilteredAndSortedProducts();
  const productsPerPage = 12;
  const totalPages = Math.ceil(filteredProducts?.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts?.slice(startIndex, startIndex + productsPerPage);

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (searchQuery) params?.set('search', searchQuery);
    if (filters?.category !== 'all') params?.set('category', filters?.category);
    if (currentPage > 1) params?.set('page', currentPage?.toString());
    
    setSearchParams(params);
  }, [searchQuery, filters?.category, currentPage, setSearchParams]);

  // Handle filter changes
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  const handleRemoveFilter = (filterType, value) => {
    if (filterType === 'priceRange') {
      setFilters(prev => ({ ...prev, minPrice: value?.minPrice, maxPrice: value?.maxPrice }));
    } else {
      setFilters(prev => ({ ...prev, [filterType]: value }));
    }
    setCurrentPage(1);
  };

  const handleClearAllFilters = () => {
    setFilters({
      category: 'all',
      brands: [],
      minRating: null,
      minPrice: 0,
      maxPrice: 1000
    });
    setSearchQuery('');
    setCurrentPage(1);
  };

  // Handle search
  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleSearchSubmit = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  // Handle add to cart
  const handleAddToCart = async (product) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));
    setCartCount(prev => prev + 1);
  };

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartCount} onCartClick={() => {}} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb />
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">Product Catalog</h1>
          <p className="text-muted-foreground max-w-2xl">
            Discover our extensive collection of premium products. Use filters to find exactly what you're looking for.
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onSearchSubmit={handleSearchSubmit}
          className="mb-6"
        />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden">
            <Button
              variant="outline"
              onClick={() => setIsMobileFilterOpen(true)}
              iconName="Filter"
              iconPosition="left"
              className="w-full"
            >
              Filters
            </Button>
          </div>

          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFiltersChange={handleFiltersChange}
            isOpen={isMobileFilterOpen}
            onClose={() => setIsMobileFilterOpen(false)}
          />

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Active Filters */}
            <ActiveFilters
              filters={filters}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={handleClearAllFilters}
            />

            {/* Sort Controls */}
            <SortControls
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              resultsCount={filteredProducts?.length}
            />

            {/* Product Grid */}
            <ProductGrid
              products={paginatedProducts}
              loading={loading}
              onAddToCart={handleAddToCart}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                className="mt-12"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;