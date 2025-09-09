import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FeaturedProducts = ({ onAddToCart }) => {
  const [loadingStates, setLoadingStates] = useState({});

  const featuredProducts = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 89.99,
      originalPrice: 129.99,
      image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.5,
      reviews: 234,
      badge: "Best Seller",
      inStock: true
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      price: 199.99,
      originalPrice: 249.99,
      image: "https://images.pixabay.com/photo/2017/08/11/14/19/smartwatch-2631771_1280.jpg",
      rating: 4.7,
      reviews: 189,
      badge: "New",
      inStock: true
    },
    {
      id: 3,
      name: "Portable Laptop Stand",
      price: 34.99,
      originalPrice: 49.99,
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&h=400&q=80",
      rating: 4.3,
      reviews: 156,
      badge: "Sale",
      inStock: true
    },
    {
      id: 4,
      name: "Wireless Charging Pad",
      price: 24.99,
      originalPrice: 39.99,
      image: "https://images.pexels.com/photos/4219654/pexels-photo-4219654.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.2,
      reviews: 98,
      badge: "Hot Deal",
      inStock: true
    },
    {
      id: 5,
      name: "USB-C Hub Adapter",
      price: 45.99,
      originalPrice: 65.99,
      image: "https://images.pixabay.com/photo/2020/02/03/00/12/usb-4815847_1280.jpg",
      rating: 4.6,
      reviews: 267,
      badge: "Popular",
      inStock: true
    },
    {
      id: 6,
      name: "Bluetooth Speaker",
      price: 79.99,
      originalPrice: 99.99,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&h=400&q=80",
      rating: 4.4,
      reviews: 143,
      badge: "Featured",
      inStock: true
    }
  ];

  const handleAddToCart = async (product) => {
    setLoadingStates(prev => ({ ...prev, [product?.id]: true }));
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (onAddToCart) {
      onAddToCart(product);
    }
    
    setLoadingStates(prev => ({ ...prev, [product?.id]: false }));
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={14} className="text-yellow-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="Star" size={14} className="text-yellow-400 fill-current opacity-50" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={14} className="text-gray-300" />
      );
    }

    return stars;
  };

  const getBadgeColor = (badge) => {
    const colors = {
      'Best Seller': 'bg-green-500',
      'New': 'bg-blue-500',
      'Sale': 'bg-red-500',
      'Hot Deal': 'bg-orange-500',
      'Popular': 'bg-purple-500',
      'Featured': 'bg-indigo-500'
    };
    return colors?.[badge] || 'bg-gray-500';
  };

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Featured Products</h2>
          <p className="text-muted-foreground">Discover our handpicked selection of top-rated items</p>
        </div>
        <Link to="/product-catalog">
          <Button variant="outline" className="hidden sm:flex">
            View All Products
            <Icon name="ArrowRight" size={16} className="ml-2" />
          </Button>
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {featuredProducts?.map((product) => (
          <div
            key={product?.id}
            className="bg-card border border-border rounded-lg shadow-soft hover:shadow-medium transition-medium group"
          >
            {/* Product Image */}
            <div className="relative overflow-hidden rounded-t-lg">
              <Link to={`/product-details?id=${product?.id}`}>
                <Image
                  src={product?.image}
                  alt={product?.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-medium"
                />
              </Link>
              
              {/* Badge */}
              {product?.badge && (
                <div className={`absolute top-3 left-3 ${getBadgeColor(product?.badge)} text-white text-xs font-medium px-2 py-1 rounded-full`}>
                  {product?.badge}
                </div>
              )}

              {/* Quick Actions */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-medium">
                <button className="w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-soft mb-2">
                  <Icon name="Heart" size={16} className="text-gray-600" />
                </button>
                <Link to={`/product-details?id=${product?.id}`}>
                  <button className="w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-soft">
                    <Icon name="Eye" size={16} className="text-gray-600" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <Link to={`/product-details?id=${product?.id}`}>
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2 hover:text-primary transition-smooth">
                  {product?.name}
                </h3>
              </Link>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {renderStars(product?.rating)}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product?.rating} ({product?.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-bold text-foreground">
                  ${product?.price}
                </span>
                {product?.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${product?.originalPrice}
                  </span>
                )}
                {product?.originalPrice && (
                  <span className="text-sm font-medium text-green-600">
                    Save ${(product?.originalPrice - product?.price)?.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Add to Cart Button */}
              <Button
                variant="default"
                size="sm"
                fullWidth
                loading={loadingStates?.[product?.id]}
                disabled={!product?.inStock}
                onClick={() => handleAddToCart(product)}
                iconName="ShoppingCart"
                iconPosition="left"
                iconSize={16}
              >
                {product?.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Mobile View All Button */}
      <div className="flex justify-center mt-8 sm:hidden">
        <Link to="/product-catalog">
          <Button variant="outline" size="lg">
            View All Products
            <Icon name="ArrowRight" size={16} className="ml-2" />
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProducts;