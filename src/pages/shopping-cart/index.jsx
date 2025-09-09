import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import CartItem from './components/CartItem';
import OrderSummary from './components/OrderSummary';
import EmptyCart from './components/EmptyCart';
import CartSummaryMobile from './components/CartSummaryMobile';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [discount, setDiscount] = useState(0);
  const [appliedPromoCode, setAppliedPromoCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Mock cart data
  useEffect(() => {
    const mockCartItems = [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 79.99,
        originalPrice: 99.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        variant: "Black",
        size: null,
        stock: 15
      },
      {
        id: 2,
        name: "Premium Cotton T-Shirt",
        category: "Clothing",
        price: 24.99,
        originalPrice: null,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        variant: "Navy Blue",
        size: "Large",
        stock: 3
      },
      {
        id: 3,
        name: "Stainless Steel Water Bottle",
        category: "Lifestyle",
        price: 19.99,
        originalPrice: null,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
        variant: "Silver",
        size: "500ml",
        stock: 8
      }
    ];
    
    setCartItems(mockCartItems);
  }, []);

  // Calculate totals
  const subtotal = cartItems?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax - discount;
  const itemCount = cartItems?.reduce((sum, item) => sum + item?.quantity, 0);

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems(prevItems =>
      prevItems?.map(item =>
        item?.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(prevItems => prevItems?.filter(item => item?.id !== itemId));
  };

  const handleApplyPromoCode = (discountAmount, promoCode) => {
    setDiscount(discountAmount);
    setAppliedPromoCode(promoCode);
  };

  const handleProceedToCheckout = () => {
    setIsLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
      navigate('/checkout', {
        state: {
          cartItems,
          subtotal,
          shipping,
          tax,
          discount,
          total,
          appliedPromoCode
        }
      });
    }, 1000);
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setCartItems([]);
      setDiscount(0);
      setAppliedPromoCode('');
    }
  };

  // Show empty cart if no items
  if (cartItems?.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={itemCount} onCartClick={() => navigate('/cart')} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          <EmptyCart />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={itemCount} onCartClick={() => navigate('/cart')} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb />
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Shopping Cart
            </h1>
            <p className="text-muted-foreground">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearCart}
              className="text-error hover:text-error hover:bg-error/10"
            >
              <Icon name="Trash2" size={16} className="mr-2" />
              Clear Cart
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/product-catalog')}
            >
              <Icon name="ArrowLeft" size={16} className="mr-2" />
              Continue Shopping
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4 mb-20 lg:mb-0">
              {cartItems?.map((item) => (
                <CartItem
                  key={item?.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemoveItem}
                />
              ))}
            </div>

            {/* Shipping Information */}
            <div className="mt-8 bg-muted rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <Icon name="Info" size={20} className="text-primary mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Shipping Information
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Free shipping on orders over $50</li>
                    <li>• Standard delivery: 3-5 business days</li>
                    <li>• Express delivery available at checkout</li>
                    <li>• Orders placed before 2 PM ship same day</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary
              subtotal={subtotal}
              shipping={shipping}
              tax={tax}
              discount={discount}
              total={total}
              onApplyPromoCode={handleApplyPromoCode}
              onProceedToCheckout={handleProceedToCheckout}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Trust Signals */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg">
            <Icon name="Shield" size={24} className="text-success" />
            <div>
              <h4 className="font-medium text-foreground">Secure Checkout</h4>
              <p className="text-sm text-muted-foreground">SSL encrypted</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg">
            <Icon name="RotateCcw" size={24} className="text-primary" />
            <div>
              <h4 className="font-medium text-foreground">Easy Returns</h4>
              <p className="text-sm text-muted-foreground">30-day policy</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg">
            <Icon name="Headphones" size={24} className="text-warning" />
            <div>
              <h4 className="font-medium text-foreground">24/7 Support</h4>
              <p className="text-sm text-muted-foreground">Always here to help</p>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Cart Summary */}
      <CartSummaryMobile
        itemCount={itemCount}
        total={total}
        onProceedToCheckout={handleProceedToCheckout}
        isLoading={isLoading}
      />
    </div>
  );
};

export default ShoppingCart;