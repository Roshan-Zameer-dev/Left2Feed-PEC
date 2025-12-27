import React, { useState, useEffect } from 'react';
import { Users, AlertTriangle, Map, Loader2 } from 'lucide-react';

import FoodCard from '../components/FoodCard';
import FoodFeedMap from '../components/FoodFeedMap';
import { getFoodListings, claimFoodListing } from '../lib/firestore';
import { useAuth } from '../contexts/AuthContext';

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
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState<'feed' | 'map'>('feed');
  const [filter, setFilter] = useState<'all' | 'veg' | 'non-veg' | 'urgent'>('all');
  const [listings, setListings] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    try {
      setLoading(true);
      const center = { lat: 13.0827, lng: 80.2707 }; // Chennai
      const radiusInM = 10000 * 1000; // 10000km to cover everything
      const rawListings = await getFoodListings(center, radiusInM);

      const transformedListings: FoodItem[] = rawListings.map((item: any) => ({
        id: item.id,
        dishName: item.dishName,
        foodType: item.foodType,
        servings: parseInt(item.servings),
        location: item.location?.address || 'Location unavailable',
        expiryTime: item.expiryTime,
        pickupTime: item.pickupTime,
        urgency: 'medium', // Default logic or calculate based on expiry
        distance: item.distanceInKm ? `${item.distanceInKm.toFixed(1)} km` : 'Unknown',
        donor: item.donorName || 'Community Donor',
        notes: item.notes,
        image: item.image,
        claimed: item.status === 'claimed'
      }));

      setListings(transformedListings);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleClaim = async (itemId: string) => {
    if (!user) {
      alert('Please login to claim food.');
      return;
    }
    try {
      await claimFoodListing(itemId, user.id);
      await fetchListings(); // Refresh data
      alert('Food claimed successfully!');
    } catch (error) {
      console.error('Error claiming food:', error);
      alert('Failed to claim food.');
    }
  };

  const filteredListings = listings.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'veg') return item.foodType === 'Veg';
    if (filter === 'non-veg') return item.foodType === 'Non-Veg';
    // Add urgent logic later
    return true;
  });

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
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${viewMode === 'feed'
                ? 'bg-primary-600 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:text-primary-600'
                }`}
            >
              <Users className="h-4 w-4 inline mr-1" />
              Feed View
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${viewMode === 'map'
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
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${filter === filterOption.key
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
          loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
          ) : filteredListings.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map(item => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onClaim={() => handleClaim(item.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No food listings found.
              </h3>
              <p className="text-gray-500">Be the first to share food!</p>
            </div>
          )
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg" style={{ height: '70vh' }}>
            <FoodFeedMap />
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodFeed;