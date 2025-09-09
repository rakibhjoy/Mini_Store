import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const CategoryNavigation = () => {
  const categories = [
    {
      id: 1,
      name: "Electronics",
      description: "Smartphones, laptops, and gadgets",
      image: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      icon: "Smartphone",
      productCount: 1250,
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      name: "Fashion",
      description: "Clothing, shoes, and accessories",
      image: "https://images.pixabay.com/photo/2017/08/01/11/48/woman-2564660_1280.jpg",
      icon: "Shirt",
      productCount: 890,
      color: "from-pink-500 to-pink-600"
    },
    {
      id: 3,
      name: "Home & Garden",
      description: "Furniture, decor, and tools",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&h=300&q=80",
      icon: "Home",
      productCount: 675,
      color: "from-green-500 to-green-600"
    },
    {
      id: 4,
      name: "Sports & Fitness",
      description: "Equipment, apparel, and supplements",
      image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      icon: "Dumbbell",
      productCount: 432,
      color: "from-orange-500 to-orange-600"
    },
    {
      id: 5,
      name: "Books & Media",
      description: "Books, movies, and music",
      image: "https://images.pixabay.com/photo/2015/11/19/21/10/glasses-1052010_1280.jpg",
      icon: "Book",
      productCount: 789,
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 6,
      name: "Beauty & Health",
      description: "Skincare, makeup, and wellness",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&h=300&q=80",
      icon: "Heart",
      productCount: 543,
      color: "from-rose-500 to-rose-600"
    }
  ];

  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Shop by Category</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our diverse range of products across different categories
        </p>
      </div>
      {/* Desktop Grid */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories?.map((category) => (
          <Link
            key={category?.id}
            to={`/product-catalog?category=${category?.name?.toLowerCase()?.replace(/\s+/g, '-')}`}
            className="group relative overflow-hidden rounded-xl shadow-soft hover:shadow-medium transition-medium"
          >
            {/* Background Image */}
            <div className="relative h-48 overflow-hidden">
              <Image
                src={category?.image}
                alt={category?.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-medium"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${category?.color} opacity-80 group-hover:opacity-70 transition-medium`} />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Icon name={category?.icon} size={18} className="text-white" />
                </div>
                <h3 className="text-xl font-bold">{category?.name}</h3>
              </div>
              <p className="text-white/90 text-sm mb-2">{category?.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-white/80 text-sm">
                  {category?.productCount?.toLocaleString()} products
                </span>
                <Icon name="ArrowRight" size={16} className="text-white group-hover:translate-x-1 transition-medium" />
              </div>
            </div>
          </Link>
        ))}
      </div>
      {/* Mobile Horizontal Scroll */}
      <div className="md:hidden">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {categories?.map((category) => (
            <Link
              key={category?.id}
              to={`/product-catalog?category=${category?.name?.toLowerCase()?.replace(/\s+/g, '-')}`}
              className="flex-shrink-0 w-64 group relative overflow-hidden rounded-xl shadow-soft hover:shadow-medium transition-medium"
            >
              {/* Background Image */}
              <div className="relative h-32 overflow-hidden">
                <Image
                  src={category?.image}
                  alt={category?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-medium"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${category?.color} opacity-80 group-hover:opacity-70 transition-medium`} />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 bg-white/20 backdrop-blur-sm rounded-md flex items-center justify-center">
                    <Icon name={category?.icon} size={14} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold">{category?.name}</h3>
                </div>
                <p className="text-white/90 text-xs mb-1 line-clamp-2">{category?.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-xs">
                    {category?.productCount?.toLocaleString()} items
                  </span>
                  <Icon name="ArrowRight" size={14} className="text-white group-hover:translate-x-1 transition-medium" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      {/* View All Categories Button */}
      <div className="text-center mt-8">
        <Link to="/product-catalog">
          <button className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-smooth">
            <span>View All Categories</span>
            <Icon name="ArrowRight" size={16} />
          </button>
        </Link>
      </div>
    </section>
  );
};

export default CategoryNavigation;