import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrackingInfo = ({ trackingNumber, carrier, estimatedDelivery, trackingUrl }) => {
  const handleTrackOrder = () => {
    if (trackingUrl) {
      window.open(trackingUrl, '_blank');
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Package" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Tracking Information</h3>
      </div>
      
      {trackingNumber ? (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Tracking Number</p>
              <p className="text-foreground font-mono text-sm bg-muted px-3 py-2 rounded">
                {trackingNumber}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Carrier</p>
              <p className="text-foreground">{carrier}</p>
            </div>
          </div>
          
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Estimated Delivery</p>
            <p className="text-foreground">{estimatedDelivery}</p>
          </div>
          
          <Button 
            variant="outline" 
            onClick={handleTrackOrder}
            iconName="ExternalLink"
            iconPosition="right"
            className="w-full sm:w-auto"
          >
            Track Your Order
          </Button>
        </div>
      ) : (
        <div className="text-center py-4">
          <Icon name="Clock" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground mb-2">
            Tracking information will be available once your order ships.
          </p>
          <p className="text-sm text-muted-foreground">
            You'll receive an email with tracking details within 1-2 business days.
          </p>
        </div>
      )}
    </div>
  );
};

export default TrackingInfo;