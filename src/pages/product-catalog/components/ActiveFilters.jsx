import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveFilters = ({ 
  filters, 
  onRemoveFilter, 
  onClearAll, 
  className = '' 
}) => {
  const getActiveFilters = () => {
    const active = [];

    // Category filter
    if (filters?.category && filters?.category !== 'all') {
      active?.push({
        type: 'category',
        label: `Category: ${filters?.category}`,
        value: filters?.category
      });
    }

    // Brand filters
    if (filters?.brands && filters?.brands?.length > 0) {
      filters?.brands?.forEach(brand => {
        active?.push({
          type: 'brand',
          label: `Brand: ${brand}`,
          value: brand
        });
      });
    }

    // Rating filter
    if (filters?.minRating) {
      active?.push({
        type: 'rating',
        label: `${filters?.minRating}+ Stars`,
        value: filters?.minRating
      });
    }

    // Price range filter
    if ((filters?.minPrice && filters?.minPrice > 0) || (filters?.maxPrice && filters?.maxPrice < 1000)) {
      active?.push({
        type: 'price',
        label: `$${filters?.minPrice || 0} - $${filters?.maxPrice || 1000}`,
        value: 'price-range'
      });
    }

    return active;
  };

  const activeFilters = getActiveFilters();

  if (activeFilters?.length === 0) {
    return null;
  }

  const handleRemoveFilter = (filter) => {
    switch (filter?.type) {
      case 'category': onRemoveFilter('category', 'all');
        break;
      case 'brand':
        const updatedBrands = filters?.brands?.filter(b => b !== filter?.value);
        onRemoveFilter('brands', updatedBrands);
        break;
      case 'rating': onRemoveFilter('minRating', null);
        break;
      case 'price': onRemoveFilter('priceRange', { minPrice: 0, maxPrice: 1000 });
        break;
      default:
        break;
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-medium text-foreground">Active Filters</h4>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-muted-foreground hover:text-foreground"
        >
          Clear All
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {activeFilters?.map((filter, index) => (
          <div
            key={`${filter?.type}-${filter?.value}-${index}`}
            className="inline-flex items-center space-x-2 bg-muted text-muted-foreground px-3 py-1.5 rounded-full text-sm"
          >
            <span>{filter?.label}</span>
            <button
              onClick={() => handleRemoveFilter(filter)}
              className="hover:text-foreground transition-colors"
              title={`Remove ${filter?.label} filter`}
            >
              <Icon name="X" size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveFilters;