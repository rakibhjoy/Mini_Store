import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    onUpdateQuantity(item?.id, newQuantity);
  };

  const handleRemove = () => {
    onRemove(item?.id);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 sm:p-6 shadow-soft">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <div className="w-full sm:w-24 h-48 sm:h-24 rounded-lg overflow-hidden bg-muted">
            <Image
              src={item?.image}
              alt={item?.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-4">
            <div className="flex-grow">
              <h3 className="text-lg font-semibold text-foreground mb-1">
                {item?.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">
                {item?.category}
              </p>
              {item?.variant && (
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium">Variant:</span> {item?.variant}
                </p>
              )}
              {item?.size && (
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-medium">Size:</span> {item?.size}
                </p>
              )}
            </div>

            {/* Price */}
            <div className="text-right">
              <p className="text-lg font-semibold text-foreground">
                ${item?.price?.toFixed(2)}
              </p>
              {item?.originalPrice && item?.originalPrice > item?.price && (
                <p className="text-sm text-muted-foreground line-through">
                  ${item?.originalPrice?.toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {/* Quantity Controls and Remove */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-muted-foreground">
                Quantity:
              </span>
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleQuantityChange(item?.quantity - 1)}
                  disabled={item?.quantity <= 1}
                  className="h-8 w-8 rounded-none border-r border-border"
                >
                  <Icon name="Minus" size={16} />
                </Button>
                <span className="px-3 py-1 text-sm font-medium min-w-[40px] text-center">
                  {item?.quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleQuantityChange(item?.quantity + 1)}
                  className="h-8 w-8 rounded-none border-l border-border"
                >
                  <Icon name="Plus" size={16} />
                </Button>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              className="text-error hover:text-error hover:bg-error/10"
            >
              <Icon name="Trash2" size={16} className="mr-2" />
              Remove
            </Button>
          </div>

          {/* Stock Status */}
          {item?.stock && (
            <div className="mt-2">
              {item?.stock < 5 ? (
                <p className="text-sm text-warning">
                  Only {item?.stock} left in stock
                </p>
              ) : (
                <p className="text-sm text-success">In Stock</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartItem;