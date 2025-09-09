import React from 'react';
import Image from '../../../components/AppImage';

const OrderSummary = ({ items, subtotal, shipping, tax, total }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">Order Summary</h2>
      <div className="space-y-4 mb-6">
        {items?.map((item) => (
          <div key={item?.id} className="flex items-center space-x-4 py-3 border-b border-border last:border-b-0">
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
              <Image 
                src={item?.image} 
                alt={item?.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-foreground truncate">{item?.name}</h3>
              {item?.variant && (
                <p className="text-sm text-muted-foreground">
                  {item?.variant?.color && `Color: ${item?.variant?.color}`}
                  {item?.variant?.size && ` • Size: ${item?.variant?.size}`}
                </p>
              )}
              <p className="text-sm text-muted-foreground">Qty: {item?.quantity}</p>
            </div>
            
            <div className="text-right">
              <p className="font-medium text-foreground">${(item?.price * item?.quantity)?.toFixed(2)}</p>
              {item?.quantity > 1 && (
                <p className="text-sm text-muted-foreground">${item?.price?.toFixed(2)} each</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-2 pt-4 border-t border-border">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="text-foreground">${subtotal?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping:</span>
          <span className="text-foreground">${shipping?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax:</span>
          <span className="text-foreground">${tax?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
          <span className="text-foreground">Total:</span>
          <span className="text-foreground">${total?.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;