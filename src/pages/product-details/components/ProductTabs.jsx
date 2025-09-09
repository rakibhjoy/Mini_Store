import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ProductTabs = ({ product = {} }) => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    {
      id: 'description',
      label: 'Description',
      icon: 'FileText',
      content: product?.description || 'No description available.'
    },
    {
      id: 'specifications',
      label: 'Specifications',
      icon: 'Settings',
      content: product?.specifications || {}
    },
    {
      id: 'shipping',
      label: 'Shipping & Returns',
      icon: 'Truck',
      content: product?.shippingInfo || {}
    }
  ];

  const renderSpecifications = (specs) => {
    if (!specs || typeof specs !== 'object' || Object.keys(specs)?.length === 0) {
      return <p className="text-muted-foreground">No specifications available.</p>;
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(specs)?.map(([key, value]) => (
          <div key={key} className="flex justify-between py-2 border-b border-border">
            <span className="font-medium text-foreground capitalize">
              {key?.replace(/([A-Z])/g, ' $1')?.trim()}:
            </span>
            <span className="text-muted-foreground">{value}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderShippingInfo = (shippingInfo) => {
    if (!shippingInfo || typeof shippingInfo !== 'object') {
      return (
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Icon name="Truck" size={20} className="text-primary mt-1" />
            <div>
              <h4 className="font-medium text-foreground">Free Shipping</h4>
              <p className="text-sm text-muted-foreground">
                Free standard shipping on orders over $50
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Icon name="RotateCcw" size={20} className="text-primary mt-1" />
            <div>
              <h4 className="font-medium text-foreground">30-Day Returns</h4>
              <p className="text-sm text-muted-foreground">
                Easy returns within 30 days of purchase
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {Object.entries(shippingInfo)?.map(([key, value]) => (
          <div key={key} className="flex items-start space-x-3">
            <Icon name="Info" size={20} className="text-primary mt-1" />
            <div>
              <h4 className="font-medium text-foreground capitalize">
                {key?.replace(/([A-Z])/g, ' $1')?.trim()}
              </h4>
              <p className="text-sm text-muted-foreground">{value}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderTabContent = (tab) => {
    switch (tab?.id) {
      case 'description':
        return (
          <div className="prose prose-sm max-w-none">
            <div 
              className="text-muted-foreground leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: tab?.content?.replace(/\n/g, '<br />') 
              }}
            />
          </div>
        );
      case 'specifications':
        return renderSpecifications(tab?.content);
      case 'shipping':
        return renderShippingInfo(tab?.content);
      default:
        return <p className="text-muted-foreground">Content not available.</p>;
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Tab Navigation */}
      <div className="flex border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-6 py-4 font-medium text-sm transition-colors relative ${
              activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-muted/30' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="p-6">
        {renderTabContent(tabs?.find(tab => tab?.id === activeTab))}
      </div>
    </div>
  );
};

export default ProductTabs;