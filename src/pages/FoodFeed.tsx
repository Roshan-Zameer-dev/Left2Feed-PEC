import React, { useState } from 'react';
import { MapPin, Clock, Users, AlertTriangle, Map } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import Button from '../components/Button';
import FoodFeedMap from '../components/FoodFeedMap';

interface FoodItem {
  id: string;
  dishName: string;
  foodType: 'Veg' | 'Non-Veg' | 'Mixed' | 'Dessert';
  servings: number;
  location: string;
  expiryTime: string;
  pickupTime: string;
  urgency: 'low' | 'medium' | 'high';
  distance: string;
  donor: string;
  notes?: string;
  image?: string;
  claimed: boolean;
}

const FoodFeed: React.FC = () => {
  const [viewMode, setViewMode] = useState<'feed' | 'map'>('map');
  const [filter, setFilter] = useState<'all' | 'veg' | 'non-veg' | 'urgent'>('all');

  const handleClaim = (itemId: string) => {
    // Handle food claiming logic
    console.log('Claiming food item:', itemId);
  };

  return (
    <div className="min-h-screen pt-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Available Food Near You
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Real-time feed of surplus food ready for pickup
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
          {/* View Toggle */}
          <div className="flex bg-white dark:bg-gray-800 rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setViewMode('feed')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                viewMode === 'feed'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              <Users className="h-4 w-4 inline mr-1" />
              Feed View
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                viewMode === 'map'
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
              }`}
            >
              <Map className="h-4 w-4 inline mr-1" />
              Map View
            </button>
          </div>

          {/* Filters */}
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'All Food' },
              { key: 'veg', label: 'Vegetarian' },
              { key: 'non-veg', label: 'Non-Veg' },
              { key: 'urgent', label: 'Urgent' },
            ].map((filterOption) => (
              <button
                key={filterOption.key}
                onClick={() => setFilter(filterOption.key as any)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  filter === filterOption.key
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-primary-600 border border-gray-200 dark:border-gray-600'
                }`}
              >
                {filterOption.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {viewMode === 'feed' ? (
          <div className="grid gap-6">
            {/* The feed view will be implemented in a later phase */}
            <div className="text-center py-12">
              <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Feed view is not yet implemented.
              </h3>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg" style={{height: '70vh'}}>
            <FoodFeedMap />
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodFeed;