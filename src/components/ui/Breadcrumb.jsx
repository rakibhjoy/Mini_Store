import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = ({ items = [], className = '' }) => {
  const location = useLocation();

  // Auto-generate breadcrumbs based on current path if no items provided
  const generateBreadcrumbs = () => {
    const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/home' }];

    const pathMap = {
      'product-catalog': 'Shop',
      'product-details': 'Product Details',
      'shopping-cart': 'Cart',
      'checkout': 'Checkout',
      'order-confirmation': 'Order Confirmation'
    };

    pathSegments?.forEach((segment, index) => {
      const path = '/' + pathSegments?.slice(0, index + 1)?.join('/');
      const label = pathMap?.[segment] || segment?.replace('-', ' ')?.replace(/\b\w/g, l => l?.toUpperCase());
      
      breadcrumbs?.push({
        label,
        path,
        isActive: index === pathSegments?.length - 1
      });
    });

    return breadcrumbs;
  };

  const breadcrumbItems = items?.length > 0 ? items : generateBreadcrumbs();

  // Don't show breadcrumbs on home page
  if (location?.pathname === '/' || location?.pathname === '/home') {
    return null;
  }

  return (
    <nav 
      className={`flex items-center space-x-2 text-sm text-muted-foreground mb-6 ${className}`}
      aria-label="Breadcrumb"
    >
      {breadcrumbItems?.map((item, index) => (
        <React.Fragment key={item?.path || index}>
          {index > 0 && (
            <Icon 
              name="ChevronRight" 
              size={14} 
              className="text-muted-foreground/60" 
            />
          )}
          
          {item?.isActive || index === breadcrumbItems?.length - 1 ? (
            <span 
              className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none"
              aria-current="page"
            >
              {item?.label}
            </span>
          ) : (
            <Link
              to={item?.path}
              className="hover:text-foreground transition-smooth truncate max-w-[150px] sm:max-w-none"
            >
              {item?.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;