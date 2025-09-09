import React from 'react';
import Icon from '../../../components/AppIcon';

const ShippingPaymentInfo = ({ shippingAddress, paymentMethod }) => {
  return (
    <div className="grid md:grid-cols-2 gap-6 mb-6">
      {/* Shipping Address */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Truck" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Shipping Address</h3>
        </div>
        
        <div className="space-y-1 text-sm">
          <p className="font-medium text-foreground">{shippingAddress?.fullName}</p>
          <p className="text-muted-foreground">{shippingAddress?.street}</p>
          {shippingAddress?.apartment && (
            <p className="text-muted-foreground">{shippingAddress?.apartment}</p>
          )}
          <p className="text-muted-foreground">
            {shippingAddress?.city}, {shippingAddress?.state} {shippingAddress?.zipCode}
          </p>
          <p className="text-muted-foreground">{shippingAddress?.country}</p>
          {shippingAddress?.phone && (
            <p className="text-muted-foreground mt-2">Phone: {shippingAddress?.phone}</p>
          )}
        </div>
      </div>
      {/* Payment Method */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="CreditCard" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Payment Method</h3>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-xs font-bold text-white">
                {paymentMethod?.type === 'visa' ? 'VISA' : 
                 paymentMethod?.type === 'mastercard' ? 'MC' : 
                 paymentMethod?.type === 'amex' ? 'AMEX' : 'CARD'}
              </span>
            </div>
            <span className="text-foreground">**** **** **** {paymentMethod?.lastFour}</span>
          </div>
          <p className="text-muted-foreground">
            Expires: {paymentMethod?.expiryMonth}/{paymentMethod?.expiryYear}
          </p>
          {paymentMethod?.billingAddress && (
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-xs font-medium text-muted-foreground mb-1">BILLING ADDRESS</p>
              <p className="text-muted-foreground">{paymentMethod?.billingAddress?.street}</p>
              <p className="text-muted-foreground">
                {paymentMethod?.billingAddress?.city}, {paymentMethod?.billingAddress?.state} {paymentMethod?.billingAddress?.zipCode}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShippingPaymentInfo;