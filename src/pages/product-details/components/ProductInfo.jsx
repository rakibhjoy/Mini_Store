import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductInfo = ({ 
  product = {}, 
  onAddToCart, 
  onAddToWishlist, 
  isInWishlist = false 
}) => {
  const [selectedVariants, setSelectedVariants] = useState({});
  const [quantity, setQuantity] = useState(1);

  const handleVariantChange = (variantType, value) => {
    setSelectedVariants(prev => ({
      ...prev,
      [variantType]: value
    }));
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 99)) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({
        ...product,
        selectedVariants,
        quantity
      });
    }
  };

  const getStockStatus = () => {
    if (!product?.stock || product?.stock === 0) {
      return { text: 'Out of Stock', color: 'text-error', available: false };
    } else if (product?.stock <= 5) {
      return { text: `Only ${product?.stock} left`, color: 'text-warning', available: true };
    } else {
      return { text: 'In Stock', color: 'text-success', available: true };
    }
  };

  const stockStatus = getStockStatus();
  const discountPercentage = product?.originalPrice && product?.price 
    ? Math.round(((product?.originalPrice - product?.price) / product?.originalPrice) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Product Title */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
          {product?.name || 'Product Name'}
        </h1>
        <p className="text-muted-foreground">
          SKU: {product?.sku || 'N/A'} | Brand: {product?.brand || 'Generic'}
        </p>
      </div>
      {/* Rating */}
      {product?.rating && (
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={16}
                className={`${
                  i < Math.floor(product?.rating)
                    ? 'text-warning fill-current' :'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {product?.rating} ({product?.reviewCount || 0} reviews)
          </span>
        </div>
      )}
      {/* Price */}
      <div className="flex items-center space-x-3">
        <span className="text-3xl font-bold text-foreground">
          ${product?.price || '0.00'}
        </span>
        {product?.originalPrice && product?.originalPrice > product?.price && (
          <>
            <span className="text-lg text-muted-foreground line-through">
              ${product?.originalPrice}
            </span>
            <span className="bg-accent text-accent-foreground px-2 py-1 rounded-md text-sm font-medium">
              {discountPercentage}% OFF
            </span>
          </>
        )}
      </div>
      {/* Stock Status */}
      <div className="flex items-center space-x-2">
        <Icon 
          name={stockStatus?.available ? "CheckCircle" : "XCircle"} 
          size={16} 
          className={stockStatus?.color} 
        />
        <span className={`font-medium ${stockStatus?.color}`}>
          {stockStatus?.text}
        </span>
      </div>
      {/* Product Variants */}
      {product?.variants && Object.keys(product?.variants)?.map((variantType) => (
        <div key={variantType} className="space-y-2">
          <label className="text-sm font-medium text-foreground capitalize">
            {variantType}:
          </label>
          <div className="flex flex-wrap gap-2">
            {product?.variants?.[variantType]?.map((option) => (
              <button
                key={option?.value}
                onClick={() => handleVariantChange(variantType, option?.value)}
                disabled={!option?.available}
                className={`px-3 py-2 border rounded-md text-sm font-medium transition-all duration-200 ${
                  selectedVariants?.[variantType] === option?.value
                    ? 'border-primary bg-primary text-primary-foreground'
                    : option?.available
                    ? 'border-border hover:border-primary' :'border-border bg-muted text-muted-foreground cursor-not-allowed'
                }`}
              >
                {option?.label}
                {!option?.available && (
                  <span className="ml-1 text-xs">(Out)</span>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}
      {/* Quantity Selector */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          Quantity:
        </label>
        <div className="flex items-center space-x-3">
          <div className="flex items-center border border-border rounded-md">
            <button
              onClick={() => handleQuantityChange(-1)}
              disabled={quantity <= 1}
              className="p-2 hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Icon name="Minus" size={16} />
            </button>
            <span className="px-4 py-2 font-medium min-w-[60px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(1)}
              disabled={quantity >= (product?.stock || 99)}
              className="p-2 hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Icon name="Plus" size={16} />
            </button>
          </div>
          <span className="text-sm text-muted-foreground">
            {product?.stock ? `${product?.stock} available` : ''}
          </span>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          onClick={handleAddToCart}
          disabled={!stockStatus?.available}
          className="w-full"
          iconName="ShoppingCart"
          iconPosition="left"
        >
          Add to Cart - ${((product?.price || 0) * quantity)?.toFixed(2)}
        </Button>
        
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={onAddToWishlist}
            className="flex-1"
            iconName={isInWishlist ? "Heart" : "Heart"}
            iconPosition="left"
          >
            {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
          </Button>
          
          <Button
            variant="outline"
            className="flex-1"
            iconName="Share"
            iconPosition="left"
          >
            Share
          </Button>
        </div>
      </div>
      {/* Product Features */}
      {product?.features && product?.features?.length > 0 && (
        <div className="border-t border-border pt-6">
          <h3 className="font-medium text-foreground mb-3">Key Features:</h3>
          <ul className="space-y-2">
            {product?.features?.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm">
                <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProductInfo;