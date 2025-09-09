import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onAddToCart, className = '' }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = async (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    
    setIsLoading(true);
    try {
      await onAddToCart(product);
      // Simulate API delay
      setTimeout(() => setIsLoading(false), 500);
    } catch (error) {
      setIsLoading(false);
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)]?.map((_, i) => (
      <Icon
        key={i}
        name="Star"
        size={14}
        className={i < Math.floor(rating) ? 'text-warning fill-current' : 'text-muted-foreground/40'}
      />
    ));
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    })?.format(price);
  };

  const discountPercentage = product?.originalPrice 
    ? Math.round(((product?.originalPrice - product?.price) / product?.originalPrice) * 100)
    : 0;

  return (
    <Link
      to={`/product-details?id=${product?.id}`}
      className={`group block bg-card border border-border rounded-lg overflow-hidden hover:shadow-medium transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
            <Icon name="Image" size={32} className="text-muted-foreground/40" />
          </div>
        )}
        
        <Image
          src={product?.image}
          alt={product?.name}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          {product?.isNew && (
            <span className="bg-success text-success-foreground text-xs font-medium px-2 py-1 rounded-full">
              New
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full">
              -{discountPercentage}%
            </span>
          )}
          {product?.stock < 10 && product?.stock > 0 && (
            <span className="bg-warning text-warning-foreground text-xs font-medium px-2 py-1 rounded-full">
              Low Stock
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex flex-col space-y-2">
            <button className="w-8 h-8 bg-card/90 backdrop-blur-sm border border-border rounded-full flex items-center justify-center hover:bg-card transition-colors">
              <Icon name="Heart" size={16} className="text-muted-foreground hover:text-accent" />
            </button>
            <button className="w-8 h-8 bg-card/90 backdrop-blur-sm border border-border rounded-full flex items-center justify-center hover:bg-card transition-colors">
              <Icon name="Eye" size={16} className="text-muted-foreground hover:text-foreground" />
            </button>
          </div>
        </div>

        {/* Out of Stock Overlay */}
        {product?.stock === 0 && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <span className="bg-destructive text-destructive-foreground text-sm font-medium px-4 py-2 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>
      {/* Product Info */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <div className="text-xs text-muted-foreground uppercase tracking-wide">
          {product?.category}
        </div>

        {/* Product Name */}
        <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {product?.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {renderStars(product?.rating)}
          </div>
          <span className="text-sm text-muted-foreground">
            ({product?.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-lg font-semibold text-foreground">
            {formatPrice(product?.price)}
          </span>
          {product?.originalPrice && product?.originalPrice > product?.price && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product?.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={product?.stock === 0 || isLoading}
          loading={isLoading}
          iconName="ShoppingCart"
          iconPosition="left"
          className="w-full mt-4"
          variant={product?.stock === 0 ? "outline" : "default"}
        >
          {product?.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </Link>
  );
};

export default ProductCard;