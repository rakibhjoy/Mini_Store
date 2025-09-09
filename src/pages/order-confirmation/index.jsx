import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import OrderSuccessHeader from './components/OrderSuccessHeader';
import OrderSummary from './components/OrderSummary';
import ShippingPaymentInfo from './components/ShippingPaymentInfo';
import TrackingInfo from './components/TrackingInfo';
import NextStepsSection from './components/NextStepsSection';
import ReturnPolicyInfo from './components/ReturnPolicyInfo';

const OrderConfirmation = () => {
  const location = useLocation();
  
  // Mock order data - in real app this would come from state/API
  const mockOrderData = {
    orderNumber: "RC-2025-001847",
    orderDate: "September 8, 2025",
    estimatedDelivery: "September 12-14, 2025",
    customerEmail: "john.doe@email.com",
    isGuestUser: false,
    items: [
      {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 199.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        variant: {
          color: "Midnight Black",
          size: null
        }
      },
      {
        id: 2,
        name: "Smartphone Case - Clear",
        price: 24.99,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=400&h=400&fit=crop",
        variant: {
          color: "Clear",
          size: "iPhone 15 Pro"
        }
      },
      {
        id: 3,
        name: "USB-C Charging Cable",
        price: 19.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
        variant: {
          color: "White",
          size: "6ft"
        }
      }
    ],
    subtotal: 269.96,
    shipping: 9.99,
    tax: 22.40,
    total: 302.35,
    shippingAddress: {
      fullName: "John Doe",
      street: "123 Main Street",
      apartment: "Apt 4B",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
      phone: "(555) 123-4567"
    },
    paymentMethod: {
      type: "visa",
      lastFour: "4242",
      expiryMonth: "12",
      expiryYear: "27",
      billingAddress: {
        street: "123 Main Street",
        city: "New York",
        state: "NY",
        zipCode: "10001"
      }
    },
    trackingNumber: "1Z999AA1234567890",
    carrier: "UPS Ground",
    trackingUrl: "https://www.ups.com/track?tracknum=1Z999AA1234567890"
  };

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Set page title
  useEffect(() => {
    document.title = `Order Confirmation - ${mockOrderData?.orderNumber} | ReactCommerce`;
  }, [mockOrderData?.orderNumber]);

  // Add missing onCartClick handler
  const handleCartClick = () => {
    // Handle cart click - could navigate to cart page or toggle cart visibility
    console.log('Cart clicked');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onCartClick={handleCartClick} />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb />
        
        <div className="space-y-8">
          {/* Success Header */}
          <OrderSuccessHeader 
            orderNumber={mockOrderData?.orderNumber}
            orderDate={mockOrderData?.orderDate}
            estimatedDelivery={mockOrderData?.estimatedDelivery}
          />
          
          {/* Order Summary */}
          <OrderSummary 
            items={mockOrderData?.items}
            subtotal={mockOrderData?.subtotal}
            shipping={mockOrderData?.shipping}
            tax={mockOrderData?.tax}
            total={mockOrderData?.total}
          />
          
          {/* Shipping and Payment Info */}
          <ShippingPaymentInfo 
            shippingAddress={mockOrderData?.shippingAddress}
            paymentMethod={mockOrderData?.paymentMethod}
          />
          
          {/* Tracking Information */}
          <TrackingInfo 
            trackingNumber={mockOrderData?.trackingNumber}
            carrier={mockOrderData?.carrier}
            estimatedDelivery={mockOrderData?.estimatedDelivery}
            trackingUrl={mockOrderData?.trackingUrl}
          />
          
          {/* Next Steps */}
          <NextStepsSection 
            isGuestUser={mockOrderData?.isGuestUser}
            customerEmail={mockOrderData?.customerEmail}
          />
          
          {/* Return Policy and Support */}
          <ReturnPolicyInfo />
        </div>
      </main>
      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          body {
            background: white !important;
          }
          
          .bg-card {
            background: white !important;
            border: 1px solid #e2e8f0 !important;
          }
          
          .bg-muted {
            background: #f7fafc !important;
          }
        }
      `}</style>
    </div>
  );
};

export default OrderConfirmation;