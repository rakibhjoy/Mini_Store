import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CustomerReviews = ({ reviews = [], productRating = 0, totalReviews = 0 }) => {
  const [filterRating, setFilterRating] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const ratingDistribution = {
    5: Math.floor(totalReviews * 0.6),
    4: Math.floor(totalReviews * 0.2),
    3: Math.floor(totalReviews * 0.1),
    2: Math.floor(totalReviews * 0.05),
    1: Math.floor(totalReviews * 0.05)
  };

  const filteredReviews = reviews?.filter(review => 
    filterRating === 'all' || review?.rating === parseInt(filterRating)
  );

  const sortedReviews = [...filteredReviews]?.sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date);
      case 'oldest':
        return new Date(a.date) - new Date(b.date);
      case 'highest':
        return b?.rating - a?.rating;
      case 'lowest':
        return a?.rating - b?.rating;
      default:
        return 0;
    }
  });

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating, size = 16) => {
    return (
      <div className="flex items-center">
        {[...Array(5)]?.map((_, i) => (
          <Icon
            key={i}
            name="Star"
            size={size}
            className={`${
              i < rating
                ? 'text-warning fill-current' :'text-muted-foreground'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Reviews Header */}
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-bold text-foreground mb-4">Customer Reviews</h2>
        
        {/* Rating Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Overall Rating */}
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-foreground mb-1">
                {productRating?.toFixed(1)}
              </div>
              {renderStars(Math.floor(productRating), 20)}
              <div className="text-sm text-muted-foreground mt-1">
                Based on {totalReviews} reviews
              </div>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1]?.map((rating) => (
              <div key={rating} className="flex items-center space-x-2">
                <span className="text-sm font-medium w-8">{rating}</span>
                <Icon name="Star" size={14} className="text-warning fill-current" />
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-warning h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${totalReviews > 0 ? (ratingDistribution?.[rating] / totalReviews) * 100 : 0}%`
                    }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-8">
                  {ratingDistribution?.[rating]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Filters and Sort */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          {/* Filter by Rating */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">Filter:</span>
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e?.target?.value)}
              className="px-3 py-1 border border-border rounded-md text-sm bg-background"
            >
              <option value="all">All ratings</option>
              <option value="5">5 stars</option>
              <option value="4">4 stars</option>
              <option value="3">3 stars</option>
              <option value="2">2 stars</option>
              <option value="1">1 star</option>
            </select>
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e?.target?.value)}
              className="px-3 py-1 border border-border rounded-md text-sm bg-background"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="highest">Highest rating</option>
              <option value="lowest">Lowest rating</option>
            </select>
          </div>
        </div>
      </div>
      {/* Reviews List */}
      <div className="p-6">
        {sortedReviews?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No reviews found for the selected filter.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedReviews?.map((review) => (
              <div key={review?.id} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
                {/* Review Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground font-medium text-sm">
                        {review?.author?.charAt(0)?.toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{review?.author}</div>
                      <div className="text-sm text-muted-foreground">
                        {formatDate(review?.date)}
                      </div>
                    </div>
                  </div>
                  {renderStars(review?.rating)}
                </div>

                {/* Review Title */}
                {review?.title && (
                  <h4 className="font-medium text-foreground mb-2">{review?.title}</h4>
                )}

                {/* Review Content */}
                <p className="text-muted-foreground leading-relaxed mb-3">
                  {review?.content}
                </p>

                {/* Review Images */}
                {review?.images && review?.images?.length > 0 && (
                  <div className="flex space-x-2 mb-3">
                    {review?.images?.map((image, index) => (
                      <div key={index} className="w-16 h-16 rounded-lg overflow-hidden">
                        <img
                          src={image}
                          alt={`Review image ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Verified Purchase Badge */}
                {review?.verified && (
                  <div className="flex items-center space-x-1 text-success text-sm">
                    <Icon name="CheckCircle" size={14} />
                    <span>Verified Purchase</span>
                  </div>
                )}

                {/* Helpful Actions */}
                <div className="flex items-center space-x-4 mt-4">
                  <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="ThumbsUp" size={14} />
                    <span>Helpful ({review?.helpful || 0})</span>
                  </button>
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Report
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Write Review Button */}
        <div className="mt-8 pt-6 border-t border-border">
          <Button variant="outline" className="w-full sm:w-auto" iconName="Edit" iconPosition="left">
            Write a Review
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomerReviews;