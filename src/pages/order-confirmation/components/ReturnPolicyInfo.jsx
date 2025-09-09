import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReturnPolicyInfo = () => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="RotateCcw" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Return Policy & Support</h3>
      </div>
      
      <div className="space-y-4">
        {/* Return Policy */}
        <div>
          <h4 className="font-medium text-foreground mb-2">30-Day Return Policy</h4>
          <p className="text-sm text-muted-foreground mb-3">
            Not satisfied with your purchase? You can return most items within 30 days 
            of delivery for a full refund. Items must be in original condition with tags attached.
          </p>
          <Button variant="ghost" size="sm" iconName="ExternalLink" iconPosition="right">
            View Full Return Policy
          </Button>
        </div>
        
        {/* Customer Support */}
        <div className="pt-4 border-t border-border">
          <h4 className="font-medium text-foreground mb-2">Customer Support</h4>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground mb-1">Phone Support</p>
              <p className="text-foreground font-medium">1-800-COMMERCE</p>
              <p className="text-xs text-muted-foreground">Mon-Fri 9AM-8PM EST</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Email Support</p>
              <p className="text-foreground font-medium">support@reactcommerce.com</p>
              <p className="text-xs text-muted-foreground">24/7 Response</p>
            </div>
          </div>
        </div>
        
        {/* FAQ Link */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground mb-1">Frequently Asked Questions</h4>
              <p className="text-sm text-muted-foreground">
                Find answers to common questions about orders, shipping, and returns.
              </p>
            </div>
            <Button variant="ghost" size="sm" iconName="ArrowRight">
              View FAQ
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicyInfo;