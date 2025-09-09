import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const EmptyCart = () => {
  const recommendedProducts = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 79.99,
      originalPrice: 99.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
      category: "Electronics"
    },
    {
      id: 2,
      name: "Premium Cotton T-Shirt",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
      category: "Clothing"
    },
    {
      id: 3,
      name: "Stainless Steel Water Bottle",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop",
      category: "Lifestyle"
    }
  ];

  const categories = [
    { name: "Electronics", icon: "Smartphone", count: 245 },
    { name: "Clothing", icon: "Shirt", count: 189 },
    { name: "Home & Garden", icon: "Home", count: 156 },
    { name: "Sports", icon: "Dumbbell", count: 98 },
    { name: "Books", icon: "Book", count: 67 },
    { name: "Beauty", icon: "Sparkles", count: 134 }
  ];

  return (
    <div className="text-center py-12">
      {/* Empty Cart Icon */}
      <div className="mb-8">
        <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="ShoppingCart" size={48} className="text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Looks like you haven't added any items to your cart yet. 
          Start shopping to fill it up with amazing products!
        </p>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <Button
          variant="default"
          size="lg"
          asChild
          className="min-w-[200px]"
        >
          <Link to="/product-catalog">
            <Icon name="Search" size={18} className="mr-2" />
            Browse Products
          </Link>
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          asChild
          className="min-w-[200px]"
        >
          <Link to="/home">
            <Icon name="Home" size={18} className="mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>
      {/* Recommended Products */}
      <div className="mb-12">
        <h3 className="text-xl font-semibold text-foreground mb-6">
          Recommended for You
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedProducts?.map((product) => (
            <div
              key={product?.id}
              className="bg-card border border-border rounded-lg p-4 shadow-soft hover:shadow-medium transition-smooth"
            >
              <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                <Image
                  src={product?.image}
                  alt={product?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="text-left">
                <p className="text-xs text-muted-foreground mb-1">
                  {product?.category}
                </p>
                <h4 className="font-medium text-foreground mb-2 line-clamp-2">
                  {product?.name}
                </h4>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-semibold text-foreground">
                      ${product?.price}
                    </span>
                    {product?.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product?.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                  >
                    <Link to={`/product-details?id=${product?.id}`}>
                      View
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Popular Categories */}
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-6">
          Popular Categories
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories?.map((category) => (
            <Link
              key={category?.name}
              to={`/product-catalog?category=${category?.name?.toLowerCase()}`}
              className="bg-card border border-border rounded-lg p-4 text-center hover:shadow-medium transition-smooth group"
            >
              <div className="w-12 h-12 mx-auto bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-smooth">
                <Icon 
                  name={category?.icon} 
                  size={24} 
                  className="text-primary" 
                />
              </div>
              <h4 className="font-medium text-foreground text-sm mb-1">
                {category?.name}
              </h4>
              <p className="text-xs text-muted-foreground">
                {category?.count} items
              </p>
            </Link>
          ))}
        </div>
      </div>
      {/* Help Section */}
      <div className="mt-12 bg-muted rounded-lg p-6">
        <h4 className="font-semibold text-foreground mb-2">
          Need help finding something?
        </h4>
        <p className="text-sm text-muted-foreground mb-4">
          Our customer support team is here to help you find the perfect products.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" size="sm">
            <Icon name="MessageCircle" size={16} className="mr-2" />
            Live Chat
          </Button>
          <Button variant="outline" size="sm">
            <Icon name="Phone" size={16} className="mr-2" />
            Call Support
          </Button>
          <Button variant="outline" size="sm">
            <Icon name="Mail" size={16} className="mr-2" />
            Email Us
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmptyCart;