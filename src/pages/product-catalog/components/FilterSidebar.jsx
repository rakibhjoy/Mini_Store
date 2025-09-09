import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFiltersChange, 
  isOpen, 
  onClose, 
  className = '' 
}) => {
  const [priceRange, setPriceRange] = useState([filters?.minPrice || 0, filters?.maxPrice || 1000]);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'home', label: 'Home & Garden' },
    { value: 'sports', label: 'Sports & Outdoors' },
    { value: 'books', label: 'Books' },
    { value: 'beauty', label: 'Beauty & Personal Care' }
  ];

  const brandOptions = [
    { value: 'apple', label: 'Apple' },
    { value: 'samsung', label: 'Samsung' },
    { value: 'nike', label: 'Nike' },
    { value: 'adidas', label: 'Adidas' },
    { value: 'sony', label: 'Sony' },
    { value: 'lg', label: 'LG' }
  ];

  const ratingOptions = [
    { value: '4', label: '4 Stars & Up' },
    { value: '3', label: '3 Stars & Up' },
    { value: '2', label: '2 Stars & Up' },
    { value: '1', label: '1 Star & Up' }
  ];

  const handleCategoryChange = (value) => {
    onFiltersChange({ ...filters, category: value });
  };

  const handleBrandChange = (brand, checked) => {
    const updatedBrands = checked 
      ? [...(filters?.brands || []), brand]
      : (filters?.brands || [])?.filter(b => b !== brand);
    onFiltersChange({ ...filters, brands: updatedBrands });
  };

  const handleRatingChange = (rating) => {
    onFiltersChange({ ...filters, minRating: rating === filters?.minRating ? null : rating });
  };

  const handlePriceRangeChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = parseInt(value);
    setPriceRange(newRange);
    onFiltersChange({ 
      ...filters, 
      minPrice: newRange?.[0], 
      maxPrice: newRange?.[1] 
    });
  };

  const clearAllFilters = () => {
    setPriceRange([0, 1000]);
    onFiltersChange({
      category: 'all',
      brands: [],
      minRating: null,
      minPrice: 0,
      maxPrice: 1000
    });
  };

  const activeFiltersCount = [
    filters?.category !== 'all' ? 1 : 0,
    (filters?.brands || [])?.length,
    filters?.minRating ? 1 : 0,
    (filters?.minPrice > 0 || filters?.maxPrice < 1000) ? 1 : 0
  ]?.reduce((sum, count) => sum + count, 0);

  const sidebarContent = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        <div className="flex items-center space-x-2">
          {activeFiltersCount > 0 && (
            <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="md:hidden"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>
      </div>

      {/* Clear All Filters */}
      {activeFiltersCount > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={clearAllFilters}
          className="w-full"
        >
          Clear All Filters
        </Button>
      )}

      {/* Category Filter */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Category</h4>
        <Select
          options={categoryOptions}
          value={filters?.category || 'all'}
          onChange={handleCategoryChange}
          placeholder="Select category"
        />
      </div>

      {/* Price Range Filter */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Price Range</h4>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <label className="block text-sm text-muted-foreground mb-1">Min</label>
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={priceRange?.[0]}
                onChange={(e) => handlePriceRangeChange(0, e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
              <span className="text-sm text-muted-foreground">${priceRange?.[0]}</span>
            </div>
            <div className="flex-1">
              <label className="block text-sm text-muted-foreground mb-1">Max</label>
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={priceRange?.[1]}
                onChange={(e) => handlePriceRangeChange(1, e?.target?.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
              <span className="text-sm text-muted-foreground">${priceRange?.[1]}</span>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            ${priceRange?.[0]} - ${priceRange?.[1]}
          </div>
        </div>
      </div>

      {/* Brand Filter */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Brand</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brandOptions?.map((brand) => (
            <Checkbox
              key={brand?.value}
              label={brand?.label}
              checked={(filters?.brands || [])?.includes(brand?.value)}
              onChange={(e) => handleBrandChange(brand?.value, e?.target?.checked)}
            />
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Customer Rating</h4>
        <div className="space-y-2">
          {ratingOptions?.map((rating) => (
            <button
              key={rating?.value}
              onClick={() => handleRatingChange(rating?.value)}
              className={`w-full flex items-center space-x-2 p-2 rounded-md text-left transition-smooth ${
                filters?.minRating === rating?.value
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <div className="flex items-center space-x-1">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={14}
                    className={i < parseInt(rating?.value) ? 'text-warning fill-current' : 'text-muted-foreground/40'}
                  />
                ))}
              </div>
              <span className="text-sm">{rating?.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`hidden md:block w-64 bg-card border border-border rounded-lg p-6 h-fit sticky top-24 ${className}`}>
        {sidebarContent}
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-card border-r border-border shadow-large overflow-y-auto">
            <div className="p-6">
              {sidebarContent}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FilterSidebar;