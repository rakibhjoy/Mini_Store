import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import PromotionalBanner from './components/PromotionalBanner';
import FeaturedProducts from './components/FeaturedProducts';
import CategoryNavigation from './components/CategoryNavigation';
import TrustSignals from './components/TrustSignals';
import NewsletterSignup from './components/NewsletterSignup';
import Icon from '../../components/AppIcon';

const Home = () => {
  const [cartCount, setCartCount] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Load cart count from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart);
        const totalItems = cartItems?.reduce((sum, item) => sum + (item?.quantity || 1), 0);
        setCartCount(totalItems);
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }

    // Handle scroll to top button visibility
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = (product) => {
    try {
      // Get existing cart
      const savedCart = localStorage.getItem('cart');
      let cartItems = savedCart ? JSON.parse(savedCart) : [];

      // Check if product already exists
      const existingItemIndex = cartItems?.findIndex(item => item?.id === product?.id);

      if (existingItemIndex > -1) {
        // Update quantity
        cartItems[existingItemIndex].quantity = (cartItems?.[existingItemIndex]?.quantity || 1) + 1;
      } else {
        // Add new item
        cartItems?.push({
          ...product,
          quantity: 1,
          addedAt: new Date()?.toISOString()
        });
      }

      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(cartItems));

      // Update cart count
      const totalItems = cartItems?.reduce((sum, item) => sum + (item?.quantity || 1), 0);
      setCartCount(totalItems);

      // Show success message (you could implement a toast notification here)
      console.log(`Added ${product?.name} to cart`);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <Helmet>
        <title>ReactCommerce - Your One-Stop Online Shopping Destination</title>
        <meta 
          name="description" 
          content="Discover amazing deals on electronics, fashion, home goods and more. Free shipping on orders over $50. Shop with confidence at ReactCommerce." 
        />
        <meta name="keywords" content="online shopping, electronics, fashion, home goods, deals, free shipping" />
        <meta property="og:title" content="ReactCommerce - Your One-Stop Online Shopping Destination" />
        <meta property="og:description" content="Discover amazing deals on electronics, fashion, home goods and more." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://reactcommerce.com" />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header cartCount={cartCount} onCartClick={() => {}} />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Promotional Banner */}
          <PromotionalBanner />

          {/* Featured Products */}
          <FeaturedProducts onAddToCart={handleAddToCart} />

          {/* Category Navigation */}
          <CategoryNavigation />

          {/* Trust Signals & Testimonials */}
          <TrustSignals />

          {/* Newsletter Signup */}
          <NewsletterSignup />
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Company Info */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Icon name="ShoppingBag" size={20} color="white" />
                  </div>
                  <span className="text-xl font-semibold text-foreground">ReactCommerce</span>
                </div>
                <p className="text-muted-foreground mb-4">
                  Your trusted online shopping destination for quality products at unbeatable prices.
                </p>
                <div className="flex space-x-4">
                  <button className="w-8 h-8 bg-muted hover:bg-muted/80 rounded-full flex items-center justify-center transition-smooth">
                    <Icon name="Facebook" size={16} className="text-muted-foreground" />
                  </button>
                  <button className="w-8 h-8 bg-muted hover:bg-muted/80 rounded-full flex items-center justify-center transition-smooth">
                    <Icon name="Twitter" size={16} className="text-muted-foreground" />
                  </button>
                  <button className="w-8 h-8 bg-muted hover:bg-muted/80 rounded-full flex items-center justify-center transition-smooth">
                    <Icon name="Instagram" size={16} className="text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="/product-catalog" className="text-muted-foreground hover:text-foreground transition-smooth">Shop All</a></li>
                  <li><a href="/product-catalog?category=electronics" className="text-muted-foreground hover:text-foreground transition-smooth">Electronics</a></li>
                  <li><a href="/product-catalog?category=fashion" className="text-muted-foreground hover:text-foreground transition-smooth">Fashion</a></li>
                  <li><a href="/product-catalog?category=home-garden" className="text-muted-foreground hover:text-foreground transition-smooth">Home & Garden</a></li>
                </ul>
              </div>

              {/* Customer Service */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Customer Service</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Contact Us</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Shipping Info</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Returns</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Size Guide</a></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Get in Touch</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Icon name="Phone" size={16} className="text-muted-foreground" />
                    <span className="text-muted-foreground">1-800-SHOP-NOW</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Mail" size={16} className="text-muted-foreground" />
                    <span className="text-muted-foreground">support@reactcommerce.com</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Icon name="MapPin" size={16} className="text-muted-foreground mt-0.5" />
                    <span className="text-muted-foreground">
                      123 Commerce Street<br />
                      New York, NY 10001
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-border pt-8 mt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-muted-foreground text-sm">
                  © {new Date()?.getFullYear()} ReactCommerce. All rights reserved.
                </p>
                <div className="flex items-center gap-6 text-sm">
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Privacy Policy</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Terms of Service</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Cookie Policy</a>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 w-12 h-12 bg-primary hover:bg-primary/90 text-white rounded-full shadow-large flex items-center justify-center transition-smooth z-40"
            aria-label="Scroll to top"
          >
            <Icon name="ArrowUp" size={20} />
          </button>
        )}
      </div>
    </>
  );
};

export default Home;