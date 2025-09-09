import React from 'react';
import Icon from '../../../components/AppIcon';

const OrderSuccessHeader = ({ orderNumber, orderDate, estimatedDelivery }) => {
  return (
    <div className="text-center mb-8">
      <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon name="CheckCircle" size={32} color="white" />
      </div>
      
      <h1 className="text-3xl font-bold text-foreground mb-2">
        Order Confirmed!
      </h1>
      
      <p className="text-lg text-muted-foreground mb-4">
        Thank you for your purchase. Your order has been successfully placed.
      </p>
      
      <div className="bg-muted rounded-lg p-4 max-w-md mx-auto">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">Order Number:</span>
            <span className="text-sm font-bold text-foreground">#{orderNumber}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">Order Date:</span>
            <span className="text-sm text-foreground">{orderDate}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground">Estimated Delivery:</span>
            <span className="text-sm text-foreground">{estimatedDelivery}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessHeader;