import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ProductImageGallery from './components/ProductImageGallery';
import ProductInfo from './components/ProductInfo';
import ProductTabs from './components/ProductTabs';
import CustomerReviews from './components/CustomerReviews';
import RelatedProducts from './components/RelatedProducts';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ProductDetails = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams?.get('id') || '1';
  
  const [cartCount, setCartCount] = useState(3);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  // Mock product data
  const mockProduct = {
    id: productId,
    name: "Premium Wireless Bluetooth Headphones",
    brand: "AudioTech Pro",
    sku: "ATP-WH-001",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.5,
    reviewCount: 128,
    stock: 15,
    description: `Experience premium audio quality with our flagship wireless headphones. Featuring advanced noise cancellation technology, these headphones deliver crystal-clear sound with deep bass and crisp highs.\n\nDesigned for comfort during extended listening sessions, the ergonomic design and premium materials ensure a perfect fit. The long-lasting battery provides up to 30 hours of continuous playback, making them perfect for travel, work, or leisure.\n\nWith quick charge technology, get 5 hours of playback with just 15 minutes of charging. The intuitive touch controls allow you to manage calls, music, and voice assistants effortlessly.`,
    specifications: {
      driverSize: "40mm Dynamic Drivers",
      frequency: "20Hz - 20kHz",
      impedance: "32 Ohms",
      batteryLife: "30 Hours",
      chargingTime: "2 Hours",
      connectivity: "Bluetooth 5.0, USB-C",
      weight: "280g",
      warranty: "2 Years"
    },
    shippingInfo: {
      freeShipping: "Free standard shipping on orders over $50",
      returns: "30-day hassle-free returns",
      warranty: "2-year manufacturer warranty included",
      delivery: "2-3 business days for standard shipping"
    },
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life with ANC off",
      "Quick charge: 15 min = 5 hours playback",
      "Premium leather ear cushions",
      "Foldable design for portability",
      "Built-in microphone for calls",
      "Touch controls for music and calls",
      "Compatible with voice assistants"
    ],
    variants: {
      color: [
        { value: 'black', label: 'Midnight Black', available: true },
        { value: 'white', label: 'Pearl White', available: true },
        { value: 'blue', label: 'Ocean Blue', available: false }
      ],
      size: [
        { value: 'standard', label: 'Standard', available: true },
        { value: 'large', label: 'Large', available: true }
      ]
    },
    images: [
      {
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
        alt: "Premium Wireless Headphones - Main View"
      },
      {
        url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
        alt: "Premium Wireless Headphones - Side View"
      },
      {
        url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=800&fit=crop",
        alt: "Premium Wireless Headphones - Folded"
      },
      {
        url: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop",
        alt: "Premium Wireless Headphones - Lifestyle"
      }
    ]
  };

  // Mock reviews data
  const mockReviews = [
    {
      id: 1,
      author: "Sarah Johnson",
      rating: 5,
      title: "Exceptional sound quality!",
      content: "These headphones exceeded my expectations. The noise cancellation is fantastic, and the battery life is exactly as advertised. Perfect for my daily commute and work-from-home setup.",
      date: "2024-08-15",
      verified: true,
      helpful: 12,
      images: []
    },
    {
      id: 2,
      author: "Mike Chen",
      rating: 4,
      title: "Great value for money",
      content: "Really impressed with the build quality and comfort. The only minor issue is that they can get a bit warm during long listening sessions, but overall very satisfied with the purchase.",
      date: "2024-08-10",
      verified: true,
      helpful: 8,
      images: []
    },
    {
      id: 3,
      author: "Emily Rodriguez",
      rating: 5,
      title: "Perfect for travel",
      content: "I travel frequently for work and these have been a game-changer. The noise cancellation works amazingly well on flights, and the quick charge feature is incredibly convenient.",
      date: "2024-08-05",
      verified: true,
      helpful: 15,
      images: []
    },
    {
      id: 4,
      author: "David Kim",
      rating: 4,
      title: "Solid performance",
      content: "Good headphones overall. Sound quality is excellent and they're comfortable to wear. The touch controls took some getting used to, but they work well once you learn them.",
      date: "2024-07-28",
      verified: false,
      helpful: 5,
      images: []
    }
  ];

  // Mock related products
  const mockRelatedProducts = [
    {
      id: 2,
      name: "Wireless Earbuds Pro",
      brand: "AudioTech",
      price: 129.99,
      originalPrice: 159.99,
      rating: 4.3,
      reviewCount: 89,
      stock: 25,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop"
    },
    {
      id: 3,
      name: "Gaming Headset RGB",
      brand: "GameSound",
      price: 89.99,
      originalPrice: null,
      rating: 4.1,
      reviewCount: 156,
      stock: 12,
      image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop"
    },
    {
      id: 4,
      name: "Studio Monitor Headphones",
      brand: "ProAudio",
      price: 299.99,
      originalPrice: 349.99,
      rating: 4.7,
      reviewCount: 67,
      stock: 8,
      image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=400&h=400&fit=crop"
    },
    {
      id: 5,
      name: "Bluetooth Speaker Portable",
      brand: "SoundWave",
      price: 79.99,
      originalPrice: null,
      rating: 4.2,
      reviewCount: 203,
      stock: 0,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop"
    }
  ];

  const handleAddToCart = (productData) => {
    setCartCount(prev => prev + (productData?.quantity || 1));
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleAddToWishlist = () => {
    setIsInWishlist(!isInWishlist);
  };

  const handleCartClick = () => {
    navigate('/shopping-cart');
  };

  const breadcrumbItems = [
    { label: 'Home', path: '/home' },
    { label: 'Shop', path: '/product-catalog' },
    { label: mockProduct?.name, path: `/product-details?id=${productId}`, isActive: true }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartCount} onCartClick={handleCartClick} />
      {/* Notification */}
      {showNotification && (
        <div className="fixed top-20 right-4 z-50 bg-success text-success-foreground px-4 py-3 rounded-lg shadow-large flex items-center space-x-2 animate-slide-down">
          <Icon name="CheckCircle" size={20} />
          <span>Product added to cart!</span>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Product Images */}
          <div>
            <ProductImageGallery 
              images={mockProduct?.images} 
              productName={mockProduct?.name} 
            />
          </div>

          {/* Product Information */}
          <div>
            <ProductInfo
              product={mockProduct}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
              isInWishlist={isInWishlist}
            />
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mb-12">
          <ProductTabs product={mockProduct} />
        </div>

        {/* Customer Reviews */}
        <div className="mb-12">
          <CustomerReviews
            reviews={mockReviews}
            productRating={mockProduct?.rating}
            totalReviews={mockProduct?.reviewCount}
          />
        </div>

        {/* Related Products */}
        <div className="mb-12">
          <RelatedProducts
            products={mockRelatedProducts}
            onAddToCart={handleAddToCart}
          />
        </div>

        {/* Back to Top Button */}
        <div className="fixed bottom-6 right-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-card shadow-large"
          >
            <Icon name="ArrowUp" size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;