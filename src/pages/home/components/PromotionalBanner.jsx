import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PromotionalBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      title: "Summer Sale 2024",
      subtitle: "Up to 70% Off",
      description: "Discover amazing deals on electronics, fashion, and home essentials",
      image: "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop",
      ctaText: "Shop Now",
      ctaLink: "/product-catalog",
      bgGradient: "from-blue-600 to-purple-700"
    },
    {
      id: 2,
      title: "New Arrivals",
      subtitle: "Fresh Collection",
      description: "Explore the latest trends in fashion and technology",
      image: "https://images.pixabay.com/photo/2017/03/13/17/26/ecommerce-2140603_1280.jpg",
      ctaText: "Explore",
      ctaLink: "/product-catalog",
      bgGradient: "from-green-600 to-teal-700"
    },
    {
      id: 3,
      title: "Free Shipping",
      subtitle: "On Orders Over $50",
      description: "Get your favorite products delivered to your doorstep at no extra cost",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&h=600&q=80",
      ctaText: "Start Shopping",
      ctaLink: "/product-catalog",
      bgGradient: "from-orange-600 to-red-700"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners?.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [banners?.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners?.length) % banners?.length);
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-xl shadow-large mb-12">
      {/* Banner Slides */}
      <div 
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {banners?.map((banner) => (
          <div key={banner?.id} className="w-full h-full flex-shrink-0 relative">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={banner?.image}
                alt={banner?.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${banner?.bgGradient} opacity-80`} />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl text-white">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                    {banner?.title}
                  </h1>
                  <p className="text-xl md:text-2xl lg:text-3xl font-semibold mb-4 text-yellow-300">
                    {banner?.subtitle}
                  </p>
                  <p className="text-lg md:text-xl mb-8 text-gray-100 max-w-lg">
                    {banner?.description}
                  </p>
                  <Link to={banner?.ctaLink}>
                    <Button 
                      variant="default" 
                      size="lg"
                      className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-3 text-lg"
                    >
                      {banner?.ctaText}
                      <Icon name="ArrowRight" size={20} className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-smooth z-20"
        aria-label="Previous slide"
      >
        <Icon name="ChevronLeft" size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-smooth z-20"
        aria-label="Next slide"
      >
        <Icon name="ChevronRight" size={24} />
      </button>
      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {banners?.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-smooth ${
              index === currentSlide 
                ? 'bg-white' :'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default PromotionalBanner;