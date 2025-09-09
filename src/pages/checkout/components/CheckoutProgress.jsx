import React from 'react';
import Icon from '../../../components/AppIcon';

const CheckoutProgress = ({ currentStep = 1, className = '' }) => {
  const steps = [
    { id: 1, title: 'Shipping', icon: 'Truck' },
    { id: 2, title: 'Payment', icon: 'CreditCard' },
    { id: 3, title: 'Review', icon: 'CheckCircle' }
  ];

  return (
    <div className={`w-full mb-8 ${className}`}>
      <div className="flex items-center justify-between">
        {steps?.map((step, index) => (
          <React.Fragment key={step?.id}>
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-smooth ${
                  step?.id <= currentStep
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-background border-border text-muted-foreground'
                }`}
              >
                <Icon name={step?.icon} size={18} />
              </div>
              <span
                className={`mt-2 text-sm font-medium ${
                  step?.id <= currentStep ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {step?.title}
              </span>
            </div>
            {index < steps?.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-4 transition-smooth ${
                  step?.id < currentStep ? 'bg-primary' : 'bg-border'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default CheckoutProgress;