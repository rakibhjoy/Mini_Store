import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const OrderSummary = ({ 
  subtotal, 
  shipping, 
  tax, 
  discount = 0, 
  total, 
  onApplyPromoCode,
  onProceedToCheckout,
  isLoading = false 
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const handleApplyPromoCode = async () => {
    if (!promoCode?.trim()) {
      setPromoError('Please enter a promo code');
      return;
    }

    setIsApplyingPromo(true);
    setPromoError('');
    setPromoSuccess('');

    try {
      // Mock promo code validation
      const validPromoCodes = {
        'SAVE10': { discount: 10, type: 'percentage' },
        'WELCOME20': { discount: 20, type: 'percentage' },
        'FLAT50': { discount: 50, type: 'fixed' }
      };

      const promo = validPromoCodes?.[promoCode?.toUpperCase()];
      
      if (promo) {
        const discountAmount = promo?.type === 'percentage' 
          ? (subtotal * promo?.discount) / 100 
          : promo?.discount;
        
        onApplyPromoCode(discountAmount, promoCode);
        setPromoSuccess(`Promo code applied! You saved $${discountAmount?.toFixed(2)}`);
        setPromoCode('');
      } else {
        setPromoError('Invalid promo code. Try SAVE10, WELCOME20, or FLAT50');
      }
    } catch (error) {
      setPromoError('Failed to apply promo code. Please try again.');
    } finally {
      setIsApplyingPromo(false);
    }
  };

  const handlePromoCodeChange = (e) => {
    setPromoCode(e?.target?.value);
    setPromoError('');
    setPromoSuccess('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft sticky top-20">
      <h2 className="text-xl font-semibold text-foreground mb-6">
        Order Summary
      </h2>
      {/* Promo Code Section */}
      <div className="mb-6">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Enter promo code"
            value={promoCode}
            onChange={handlePromoCodeChange}
            className="flex-1"
            disabled={isApplyingPromo}
          />
          <Button
            variant="outline"
            onClick={handleApplyPromoCode}
            disabled={isApplyingPromo || !promoCode?.trim()}
            loading={isApplyingPromo}
            className="whitespace-nowrap"
          >
            Apply
          </Button>
        </div>
        
        {promoError && (
          <p className="text-sm text-error mt-2 flex items-center">
            <Icon name="AlertCircle" size={14} className="mr-1" />
            {promoError}
          </p>
        )}
        
        {promoSuccess && (
          <p className="text-sm text-success mt-2 flex items-center">
            <Icon name="CheckCircle" size={14} className="mr-1" />
            {promoSuccess}
          </p>
        )}
      </div>
      {/* Price Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground font-medium">
            ${subtotal?.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground font-medium">
            {shipping === 0 ? 'Free' : `$${shipping?.toFixed(2)}`}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax</span>
          <span className="text-foreground font-medium">
            ${tax?.toFixed(2)}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Discount</span>
            <span className="text-success font-medium">
              -${discount?.toFixed(2)}
            </span>
          </div>
        )}

        <div className="border-t border-border pt-3">
          <div className="flex justify-between">
            <span className="text-lg font-semibold text-foreground">Total</span>
            <span className="text-lg font-semibold text-foreground">
              ${total?.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
      {/* Shipping Info */}
      <div className="bg-muted rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Icon name="Truck" size={20} className="text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Free shipping on orders over $50
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Estimated delivery: 3-5 business days
            </p>
          </div>
        </div>
      </div>
      {/* Security Badge */}
      <div className="flex items-center justify-center space-x-2 mb-6 text-xs text-muted-foreground">
        <Icon name="Shield" size={16} className="text-success" />
        <span>Secure checkout with SSL encryption</span>
      </div>
      {/* Checkout Button */}
      <Button
        variant="default"
        size="lg"
        fullWidth
        onClick={onProceedToCheckout}
        loading={isLoading}
        className="mb-4"
      >
        <Icon name="CreditCard" size={18} className="mr-2" />
        Proceed to Checkout
      </Button>
      {/* Continue Shopping Link */}
      <Button
        variant="ghost"
        size="sm"
        fullWidth
        onClick={() => window.location.href = '/product-catalog'}
        className="text-muted-foreground hover:text-foreground"
      >
        <Icon name="ArrowLeft" size={16} className="mr-2" />
        Continue Shopping
      </Button>
    </div>
  );
};

export default OrderSummary;