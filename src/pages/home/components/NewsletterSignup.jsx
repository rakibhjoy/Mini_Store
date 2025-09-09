import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubscribed(true);
      setEmail('');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const benefits = [
    {
      id: 1,
      icon: "Tag",
      text: "Exclusive deals and early access to sales"
    },
    {
      id: 2,
      icon: "Bell",
      text: "New product announcements and updates"
    },
    {
      id: 3,
      icon: "Gift",
      text: "Special birthday discounts and rewards"
    }
  ];

  if (isSubscribed) {
    return (
      <section className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 mb-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to Our Newsletter!</h2>
          <p className="text-muted-foreground mb-6">
            Thank you for subscribing! You'll receive exclusive deals and updates directly in your inbox.
          </p>
          <Button
            variant="outline"
            onClick={() => setIsSubscribed(false)}
            className="mx-auto"
          >
            Subscribe Another Email
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-8 mb-16">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Stay Updated with Our Newsletter
            </h2>
            <p className="text-muted-foreground mb-6">
              Join over 50,000 subscribers and be the first to know about new products, 
              exclusive deals, and special offers.
            </p>

            {/* Benefits */}
            <div className="space-y-3 mb-6">
              {benefits?.map((benefit) => (
                <div key={benefit?.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name={benefit?.icon} size={16} className="text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">{benefit?.text}</span>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Icon name="Shield" size={14} />
                <span>No spam, ever</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="X" size={14} />
                <span>Unsubscribe anytime</span>
              </div>
            </div>
          </div>

          {/* Signup Form */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  label="Email Address"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e?.target?.value)}
                  error={error}
                  required
                  className="mb-4"
                />
              </div>

              <Button
                type="submit"
                variant="default"
                size="lg"
                fullWidth
                loading={isLoading}
                iconName="Mail"
                iconPosition="left"
              >
                Subscribe Now
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By subscribing, you agree to our{' '}
                <button type="button" className="text-primary hover:underline">
                  Privacy Policy
                </button>{' '}
                and{' '}
                <button type="button" className="text-primary hover:underline">
                  Terms of Service
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;