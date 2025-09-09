import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import CheckoutProgress from './components/CheckoutProgress';
import ShippingForm from './components/ShippingForm';
import PaymentForm from './components/PaymentForm';
import OrderReview from './components/OrderReview';
import OrderSummary from './components/OrderSummary';

const Checkout = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    shipping: {},
    payment: {}
  });

  useEffect(() => {
    // Check if user has items in cart (in real app, this would check actual cart state)
    const hasCartItems = true; // Mock check
    if (!hasCartItems) {
      navigate('/shopping-cart');
    }
  }, [navigate]);

  const handleShippingNext = (shippingData) => {
    setFormData(prev => ({ ...prev, shipping: shippingData }));
    setCurrentStep(2);
  };

  const handlePaymentNext = (paymentData) => {
    setFormData(prev => ({ ...prev, payment: paymentData }));
    setCurrentStep(3);
  };

  const handlePaymentBack = () => {
    setCurrentStep(1);
  };

  const handleReviewBack = () => {
    setCurrentStep(2);
  };

  const handlePlaceOrder = (orderData) => {
    // In a real app, this would make an API call to create the order
    console.log('Order placed:', orderData);
    
    // Navigate to order confirmation
    navigate('/order-confirmation', {
      state: {
        orderData,
        orderNumber: `ORD-${Date.now()}`,
        estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)?.toLocaleDateString()
      }
    });
  };

  const breadcrumbItems = [
    { label: 'Home', path: '/home' },
    { label: 'Cart', path: '/shopping-cart' },
    { label: 'Checkout', path: '/checkout', isActive: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header onCartClick={() => navigate('/shopping-cart')} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Checkout</h1>
          <p className="text-muted-foreground">
            Complete your purchase securely and safely
          </p>
        </div>

        <CheckoutProgress currentStep={currentStep} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <ShippingForm
                onNext={handleShippingNext}
                initialData={formData?.shipping}
              />
            )}

            {currentStep === 2 && (
              <PaymentForm
                onNext={handlePaymentNext}
                onBack={handlePaymentBack}
                initialData={formData?.payment}
              />
            )}

            {currentStep === 3 && (
              <OrderReview
                onPlaceOrder={handlePlaceOrder}
                onBack={handleReviewBack}
                shippingData={formData?.shipping}
                paymentData={formData?.payment}
              />
            )}
          </div>

          <div className="lg:col-span-1">
            <OrderSummary />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;