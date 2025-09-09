import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const PaymentForm = ({ onNext, onBack, initialData = {}, className = '' }) => {
  const [formData, setFormData] = useState({
    cardNumber: initialData?.cardNumber || '',
    expiryDate: initialData?.expiryDate || '',
    cvv: initialData?.cvv || '',
    cardholderName: initialData?.cardholderName || '',
    billingAddress: initialData?.billingAddress || '',
    billingCity: initialData?.billingCity || '',
    billingState: initialData?.billingState || '',
    billingZip: initialData?.billingZip || '',
    sameAsShipping: initialData?.sameAsShipping || true,
    paymentMethod: initialData?.paymentMethod || 'credit-card'
  });

  const [errors, setErrors] = useState({});

  const paymentMethods = [
    { value: 'credit-card', label: 'Credit Card' },
    { value: 'paypal', label: 'PayPal' },
    { value: 'apple-pay', label: 'Apple Pay' },
    { value: 'google-pay', label: 'Google Pay' }
  ];

  const stateOptions = [
    { value: 'CA', label: 'California' },
    { value: 'NY', label: 'New York' },
    { value: 'TX', label: 'Texas' },
    { value: 'FL', label: 'Florida' },
    { value: 'IL', label: 'Illinois' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const formatCardNumber = (value) => {
    const v = value?.replace(/\s+/g, '')?.replace(/[^0-9]/gi, '');
    const matches = v?.match(/\d{4,16}/g);
    const match = matches && matches?.[0] || '';
    const parts = [];
    for (let i = 0, len = match?.length; i < len; i += 4) {
      parts?.push(match?.substring(i, i + 4));
    }
    if (parts?.length) {
      return parts?.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value?.replace(/\D/g, '');
    if (v?.length >= 2) {
      return v?.substring(0, 2) + '/' + v?.substring(2, 4);
    }
    return v;
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData?.paymentMethod === 'credit-card') {
      if (!formData?.cardNumber?.trim()) newErrors.cardNumber = 'Card number is required';
      else if (formData?.cardNumber?.replace(/\s/g, '')?.length < 16) newErrors.cardNumber = 'Card number must be 16 digits';
      
      if (!formData?.expiryDate?.trim()) newErrors.expiryDate = 'Expiry date is required';
      if (!formData?.cvv?.trim()) newErrors.cvv = 'CVV is required';
      else if (formData?.cvv?.length < 3) newErrors.cvv = 'CVV must be at least 3 digits';
      
      if (!formData?.cardholderName?.trim()) newErrors.cardholderName = 'Cardholder name is required';

      if (!formData?.sameAsShipping) {
        if (!formData?.billingAddress?.trim()) newErrors.billingAddress = 'Billing address is required';
        if (!formData?.billingCity?.trim()) newErrors.billingCity = 'Billing city is required';
        if (!formData?.billingState) newErrors.billingState = 'Billing state is required';
        if (!formData?.billingZip?.trim()) newErrors.billingZip = 'Billing ZIP is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onNext(formData);
    }
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      <h2 className="text-xl font-semibold text-foreground mb-6">Payment Information</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Select
          label="Payment Method"
          options={paymentMethods}
          value={formData?.paymentMethod}
          onChange={(value) => handleInputChange('paymentMethod', value)}
          required
        />

        {formData?.paymentMethod === 'credit-card' && (
          <>
            <div className="space-y-4">
              <Input
                label="Card Number"
                type="text"
                placeholder="1234 5678 9012 3456"
                value={formData?.cardNumber}
                onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e?.target?.value))}
                error={errors?.cardNumber}
                maxLength={19}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Expiry Date"
                  type="text"
                  placeholder="MM/YY"
                  value={formData?.expiryDate}
                  onChange={(e) => handleInputChange('expiryDate', formatExpiryDate(e?.target?.value))}
                  error={errors?.expiryDate}
                  maxLength={5}
                  required
                />
                <Input
                  label="CVV"
                  type="text"
                  placeholder="123"
                  value={formData?.cvv}
                  onChange={(e) => handleInputChange('cvv', e?.target?.value?.replace(/\D/g, ''))}
                  error={errors?.cvv}
                  maxLength={4}
                  required
                />
              </div>

              <Input
                label="Cardholder Name"
                type="text"
                placeholder="Enter name on card"
                value={formData?.cardholderName}
                onChange={(e) => handleInputChange('cardholderName', e?.target?.value)}
                error={errors?.cardholderName}
                required
              />
            </div>

            <div className="pt-4 border-t border-border">
              <Checkbox
                label="Billing address same as shipping address"
                checked={formData?.sameAsShipping}
                onChange={(e) => handleInputChange('sameAsShipping', e?.target?.checked)}
              />

              {!formData?.sameAsShipping && (
                <div className="mt-4 space-y-4">
                  <Input
                    label="Billing Address"
                    type="text"
                    placeholder="Enter billing address"
                    value={formData?.billingAddress}
                    onChange={(e) => handleInputChange('billingAddress', e?.target?.value)}
                    error={errors?.billingAddress}
                    required
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                      label="City"
                      type="text"
                      placeholder="Enter city"
                      value={formData?.billingCity}
                      onChange={(e) => handleInputChange('billingCity', e?.target?.value)}
                      error={errors?.billingCity}
                      required
                    />
                    <Select
                      label="State"
                      options={stateOptions}
                      value={formData?.billingState}
                      onChange={(value) => handleInputChange('billingState', value)}
                      error={errors?.billingState}
                      placeholder="Select state"
                      required
                    />
                    <Input
                      label="ZIP Code"
                      type="text"
                      placeholder="Enter ZIP"
                      value={formData?.billingZip}
                      onChange={(e) => handleInputChange('billingZip', e?.target?.value)}
                      error={errors?.billingZip}
                      required
                    />
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {formData?.paymentMethod !== 'credit-card' && (
          <div className="bg-muted rounded-lg p-6 text-center">
            <Icon name="ExternalLink" size={48} className="mx-auto mb-4 text-muted-foreground" />
            <p className="text-foreground font-medium mb-2">
              You will be redirected to {paymentMethods?.find(m => m?.value === formData?.paymentMethod)?.label}
            </p>
            <p className="text-muted-foreground text-sm">
              Complete your payment securely on their platform
            </p>
          </div>
        )}

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Shield" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">Secure Payment</p>
              <p className="text-xs text-muted-foreground">Your payment information is encrypted and secure</p>
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
            Back to Shipping
          </Button>
          <Button type="submit" iconName="ArrowRight" iconPosition="right">
            Review Order
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PaymentForm;