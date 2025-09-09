import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedProducts = ({ products = [], onAddToCart }) => {
  const renderStars = (rating) => {
    return (
      <div className="flex items-center">
        {[...Array(5)]?.map((_, i) => (
          <Icon
            key={i}
            name="Star"
            size={12}
            className={`${
              i < Math.floor(rating)
                ? 'text-warning fill-current' :'text-muted-foreground'
            }`}
          />
        ))}
      </div>
    );
  };

  const handleAddToCart = (product, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  if (!products?.length) {
    return null;
  }

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-bold text-foreground">Related Products</h2>
        <p className="text-sm text-muted-foreground mt-1">
          You might also like these products
        </p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products?.map((product) => (
            <Link
              key={product?.id}
              to={`/product-details?id=${product?.id}`}
              className="group bg-background rounded-lg border border-border overflow-hidden hover:shadow-medium transition-all duration-200"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product?.image}
                  alt={product?.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Quick Add Button */}
                <button
                  onClick={(e) => handleAddToCart(product, e)}
                  className="absolute bottom-2 right-2 bg-primary text-primary-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-primary/90"
                  title="Add to cart"
                >
                  <Icon name="ShoppingCart" size={14} />
                </button>

                {/* Discount Badge */}
                {product?.originalPrice && product?.originalPrice > product?.price && (
                  <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-md text-xs font-medium">
                    {Math.round(((product?.originalPrice - product?.price) / product?.originalPrice) * 100)}% OFF
                  </div>
                )}

                {/* Stock Status */}
                {product?.stock === 0 && (
                  <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                    <span className="bg-error text-error-foreground px-3 py-1 rounded-md text-sm font-medium">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-3">
                <h3 className="font-medium text-foreground text-sm mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                  {product?.name}
                </h3>
                
                {/* Rating */}
                {product?.rating && (
                  <div className="flex items-center space-x-1 mb-2">
                    {renderStars(product?.rating)}
                    <span className="text-xs text-muted-foreground">
                      ({product?.reviewCount || 0})
                    </span>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-foreground">
                    ${product?.price}
                  </span>
                  {product?.originalPrice && product?.originalPrice > product?.price && (
                    <span className="text-xs text-muted-foreground line-through">
                      ${product?.originalPrice}
                    </span>
                  )}
                </div>

                {/* Brand */}
                {product?.brand && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {product?.brand}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-6 text-center">
          <Button 
            variant="outline" 
            asChild
            iconName="ArrowRight" 
            iconPosition="right"
          >
            <Link to="/product-catalog">
              View More Products
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RelatedProducts;