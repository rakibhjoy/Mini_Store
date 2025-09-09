import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CartSummaryMobile = ({ 
  itemCount, 
  total, 
  onProceedToCheckout, 
  isLoading = false 
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-large z-40 lg:hidden">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm text-muted-foreground">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
          </p>
          <p className="text-lg font-semibold text-foreground">
            Total: ${total?.toFixed(2)}
          </p>
        </div>
        
        <Button
          variant="default"
          size="lg"
          onClick={onProceedToCheckout}
          loading={isLoading}
          className="min-w-[140px]"
        >
          <Icon name="CreditCard" size={18} className="mr-2" />
          Checkout
        </Button>
      </div>
      <div className="flex items-center justify-center text-xs text-muted-foreground">
        <Icon name="Shield" size={14} className="text-success mr-1" />
        <span>Secure checkout</span>
      </div>
    </div>
  );
};

export default CartSummaryMobile;