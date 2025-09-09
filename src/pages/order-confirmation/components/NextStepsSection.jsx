import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NextStepsSection = ({ isGuestUser, customerEmail }) => {
  const handlePrintOrder = () => {
    window.print();
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">What's Next?</h3>
      
      <div className="space-y-4">
        {/* Email Confirmation */}
        <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
          <Icon name="Mail" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Email Confirmation Sent</h4>
            <p className="text-sm text-muted-foreground">
              A detailed order confirmation has been sent to{' '}
              <span className="font-medium text-foreground">{customerEmail}</span>
            </p>
          </div>
        </div>
        
        {/* Account Creation for Guest Users */}
        {isGuestUser && (
          <div className="flex items-start space-x-3 p-4 bg-accent/10 rounded-lg border border-accent/20">
            <Icon name="UserPlus" size={20} className="text-accent mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-foreground mb-1">Create an Account</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Create an account to easily track this order and manage future purchases.
              </p>
              <Button variant="outline" size="sm">
                Create Account
              </Button>
            </div>
          </div>
        )}
        
        {/* Order Tracking */}
        <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
          <Icon name="Search" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Track Your Order</h4>
            <p className="text-sm text-muted-foreground">
              Use your order number to check status updates and delivery progress.
            </p>
          </div>
        </div>
        
        {/* Customer Support */}
        <div className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
          <Icon name="HelpCircle" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Need Help?</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Our customer support team is here to assist you.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" size="sm" iconName="Phone" iconPosition="left">
                Call Support
              </Button>
              <Button variant="ghost" size="sm" iconName="MessageCircle" iconPosition="left">
                Live Chat
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-border">
        <Button 
          variant="outline" 
          onClick={handlePrintOrder}
          iconName="Printer"
          iconPosition="left"
          className="flex-1 sm:flex-none"
        >
          Print Order
        </Button>
        
        <Link to="/product-catalog" className="flex-1">
          <Button variant="default" className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NextStepsSection;