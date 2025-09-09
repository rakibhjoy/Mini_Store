import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const OrderReview = ({ onPlaceOrder, onBack, shippingData, paymentData, className = '' }) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Mock cart items
  const cartItems = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 199.99,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      price: 299.99,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 79.99,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop"
    }
  ];

  const subtotal = cartItems?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const shippingCost = shippingData?.shippingMethod === 'express' ? 9.99 : 
                      shippingData?.shippingMethod === 'overnight' ? 24.99 : 0;
  const tax = subtotal * 0.08; // 8% tax
  const discount = appliedPromo ? subtotal * 0.1 : 0; // 10% discount
  const total = subtotal + shippingCost + tax - discount;

  const validPromoCodes = ['SAVE10', 'WELCOME20', 'FIRST15'];

  const handleApplyPromo = () => {
    if (validPromoCodes?.includes(promoCode?.toUpperCase())) {
      setAppliedPromo({
        code: promoCode?.toUpperCase(),
        discount: subtotal * 0.1
      });
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode('');
  };

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    // Simulate order processing
    setTimeout(() => {
      onPlaceOrder({
        items: cartItems,
        shipping: shippingData,
        payment: paymentData,
        totals: {
          subtotal,
          shipping: shippingCost,
          tax,
          discount,
          total
        },
        promoCode: appliedPromo?.code
      });
    }, 2000);
  };

  const getShippingMethodLabel = (method) => {
    switch (method) {
      case 'express': return 'Express Shipping (2-3 days)';
      case 'overnight': return 'Overnight Shipping (1 day)';
      default: return 'Standard Shipping (5-7 days)';
    }
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      <h2 className="text-xl font-semibold text-foreground mb-6">Review Your Order</h2>
      <div className="space-y-6">
        {/* Order Items */}
        <div>
          <h3 className="text-lg font-medium text-foreground mb-4">Order Items</h3>
          <div className="space-y-4">
            {cartItems?.map((item) => (
              <div key={item?.id} className="flex items-center space-x-4 p-4 bg-muted rounded-lg">
                <div className="w-16 h-16 rounded-lg overflow-hidden">
                  <Image
                    src={item?.image}
                    alt={item?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{item?.name}</h4>
                  <p className="text-sm text-muted-foreground">Quantity: {item?.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">${(item?.price * item?.quantity)?.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">${item?.price?.toFixed(2)} each</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Information */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Shipping Information</h3>
          <div className="bg-muted rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-medium text-foreground">{shippingData?.firstName} {shippingData?.lastName}</p>
                <p className="text-sm text-muted-foreground">{shippingData?.address}</p>
                <p className="text-sm text-muted-foreground">
                  {shippingData?.city}, {shippingData?.state} {shippingData?.zipCode}
                </p>
                <p className="text-sm text-muted-foreground">{shippingData?.email}</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Shipping Method</p>
                <p className="text-sm text-muted-foreground">
                  {getShippingMethodLabel(shippingData?.shippingMethod)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Payment Information</h3>
          <div className="bg-muted rounded-lg p-4">
            {paymentData?.paymentMethod === 'credit-card' ? (
              <div className="flex items-center space-x-3">
                <Icon name="CreditCard" size={20} className="text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Credit Card</p>
                  <p className="text-sm text-muted-foreground">
                    **** **** **** {paymentData?.cardNumber?.slice(-4)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Icon name="Wallet" size={20} className="text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">
                    {paymentData?.paymentMethod?.replace('-', ' ')?.replace(/\b\w/g, l => l?.toUpperCase())}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Promo Code */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Promo Code</h3>
          {!appliedPromo ? (
            <div className="flex space-x-2">
              <Input
                type="text"
                placeholder="Enter promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e?.target?.value)}
                className="flex-1"
              />
              <Button 
                variant="outline" 
                onClick={handleApplyPromo}
                disabled={!promoCode?.trim()}
              >
                Apply
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-success/10 border border-success/20 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="text-sm font-medium text-success">
                  {appliedPromo?.code} applied
                </span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleRemovePromo}>
                Remove
              </Button>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">${subtotal?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-foreground">
                {shippingCost === 0 ? 'Free' : `$${shippingCost?.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="text-foreground">${tax?.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-success">Discount</span>
                <span className="text-success">-${discount?.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-foreground">${total?.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
            Back to Payment
          </Button>
          <Button 
            onClick={handlePlaceOrder}
            loading={isPlacingOrder}
            iconName="ShoppingBag"
            iconPosition="left"
            className="min-w-[160px]"
          >
            {isPlacingOrder ? 'Processing...' : 'Place Order'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderReview;