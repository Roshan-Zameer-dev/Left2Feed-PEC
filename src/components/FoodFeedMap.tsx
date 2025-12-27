import React, { useState, useEffect, useCallback } from 'react';
import { GoogleMap, MarkerClusterer, Marker, InfoWindow } from '@react-google-maps/api';
import { useGoogleMaps } from '../contexts/GoogleMapsContext';
import { getFoodListings, claimFoodListing } from '../lib/firestore';
import { useAuth } from '../contexts/AuthContext';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const FoodFeedMap: React.FC = () => {
  const { isLoaded, loadError } = useGoogleMaps();

  const { user } = useAuth();
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [listings, setListings] = useState<any[]>([]);
  const [selectedListing, setSelectedListing] = useState<any | null>(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const center = { lat: 13.0827, lng: 80.2707 }; // Chennai
        const radiusInM = 10000 * 1000; // 10000km
        const listingsData = await getFoodListings(center, radiusInM);
        setListings(listingsData);
      } catch (error) {
        console.error('Error fetching food listings:', error);
      }
    };

    fetchListings();
  }, []);

  // Auto-zoom to fit all markers when listings change
  useEffect(() => {
    if (map && listings.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      let hasValidLocation = false;

      listings.forEach((listing) => {
        if (listing.location && listing.location.lat && listing.location.lng) {
          bounds.extend({ lat: listing.location.lat, lng: listing.location.lng });
          hasValidLocation = true;
        }
      });

      if (hasValidLocation) {
        map.fitBounds(bounds);
        // Optional: Adjust zoom if only one marker to prevent being too zoomed in
        if (listings.length === 1) {
          const listener = google.maps.event.addListener(map, "idle", () => {
            map.setZoom(14);
            google.maps.event.removeListener(listener);
          });
        }
      }
    }
  }, [map, listings]);

  const onLoad = useCallback(function callback(mapInstance: google.maps.Map) {
    const center = new google.maps.LatLng(13.0827, 80.2707); // Chennai
    mapInstance.setCenter(center);
    mapInstance.setZoom(12);
    setMap(mapInstance);
  }, []);

  const onUnmount = useCallback(function callback() {
    setMap(null);
  }, []);

  const handleClaim = async (listingId: string) => {
    if (!user) {
      console.error('User not authenticated');
      return;
    }
    try {
      await claimFoodListing(listingId, user.id);
      // Refresh the listings after claiming
      const center = { lat: 13.0827, lng: 80.2707 }; // Chennai
      const radiusInM = 10000 * 1000; // 10000km
      const listingsData = await getFoodListings(center, radiusInM);
      setListings(listingsData);
      setSelectedListing(null);
    } catch (error) {
      console.error('Error claiming food listing:', error);
    }
  };

  if (loadError) {
    return <div>Error loading maps</div>;
  }

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      onLoad={onLoad}
      onUnmount={onUnmount}
    >
      <MarkerClusterer>
        {(clusterer) => (
          <>
            {listings.map((listing) => (
              listing.location && listing.location.lat && listing.location.lng ? (
                <Marker
                  key={listing.id}
                  position={listing.location}
                  clusterer={clusterer}
                  onClick={() => setSelectedListing(listing)}
                />
              ) : null
            ))}
          </>
        )}
      </MarkerClusterer>

      {selectedListing && selectedListing.location && (
        <InfoWindow
          position={selectedListing.location}
          onCloseClick={() => setSelectedListing(null)}
        >
          <div className="p-2 min-w-[200px]">
            <h3 className="font-bold text-lg mb-1">{selectedListing.dishName}</h3>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Servings:</span> {selectedListing.servings}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-medium">Address:</span> {selectedListing.location.address || 'Location details unavailable'}
            </p>
            <button
              onClick={() => handleClaim(selectedListing.id)}
              className="w-full bg-primary-600 text-white px-3 py-1.5 rounded-md hover:bg-primary-700 text-sm font-medium transition-colors"
            >
              Claim Food
            </button>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  ) : <div className="h-full w-full flex items-center justify-center bg-gray-100">Loading Map...</div>;
};

export default FoodFeedMap;
