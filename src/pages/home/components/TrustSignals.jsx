import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      id: 1,
      icon: "Shield",
      title: "Secure Shopping",
      description: "256-bit SSL encryption protects your personal information",
      color: "text-green-600"
    },
    {
      id: 2,
      icon: "Truck",
      title: "Free Shipping",
      description: "Free delivery on orders over $50 within 3-5 business days",
      color: "text-blue-600"
    },
    {
      id: 3,
      icon: "RotateCcw",
      title: "Easy Returns",
      description: "30-day hassle-free return policy with full refund",
      color: "text-purple-600"
    },
    {
      id: 4,
      icon: "Headphones",
      title: "24/7 Support",
      description: "Round-the-clock customer service via chat, email, or phone",
      color: "text-orange-600"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, NY",
      rating: 5,
      comment: "Amazing shopping experience! Fast delivery and excellent customer service. The product quality exceeded my expectations.",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      verified: true
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "San Francisco, CA",
      rating: 5,
      comment: "I've been shopping here for over a year. Great prices, authentic products, and the return process is super smooth.",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      verified: true
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      location: "Austin, TX",
      rating: 5,
      comment: "Love the variety of products and the user-friendly website. Customer support helped me track my order efficiently.",
      avatar: "https://randomuser.me/api/portraits/women/28.jpg",
      verified: true
    }
  ];

  const securityBadges = [
    {
      id: 1,
      name: "SSL Secured",
      icon: "Lock",
      description: "Your data is protected"
    },
    {
      id: 2,
      name: "Money Back",
      icon: "DollarSign",
      description: "100% guarantee"
    },
    {
      id: 3,
      name: "Trusted Store",
      icon: "Award",
      description: "Verified merchant"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={14}
        className={`${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="mb-16">
      {/* Trust Features */}
      <div className="bg-muted rounded-xl p-8 mb-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Why Shop With Us?</h2>
          <p className="text-muted-foreground">Your satisfaction and security are our top priorities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures?.map((feature) => (
            <div key={feature?.id} className="text-center">
              <div className={`w-16 h-16 ${feature?.color} bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft`}>
                <Icon name={feature?.icon} size={24} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature?.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Customer Testimonials */}
      <div className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">What Our Customers Say</h2>
          <p className="text-muted-foreground">Join thousands of satisfied customers worldwide</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials?.map((testimonial) => (
            <div key={testimonial?.id} className="bg-card border border-border rounded-lg p-6 shadow-soft">
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {renderStars(testimonial?.rating)}
              </div>

              {/* Comment */}
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "{testimonial?.comment}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial?.avatar}
                  alt={testimonial?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-foreground">{testimonial?.name}</h4>
                    {testimonial?.verified && (
                      <Icon name="CheckCircle" size={14} className="text-green-600" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{testimonial?.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Security Badges */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Shop with Confidence</h3>
            <p className="text-muted-foreground">
              Your security and privacy are protected by industry-leading standards
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            {securityBadges?.map((badge) => (
              <div key={badge?.id} className="flex items-center gap-2 text-center">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name={badge?.icon} size={18} className="text-primary" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-foreground">{badge?.name}</div>
                  <div className="text-xs text-muted-foreground">{badge?.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;