import React, { useState, useEffect, useCallback } from 'react';
import { useJsApiLoader, GoogleMap, MarkerClusterer, Marker, InfoWindow } from '@react-google-maps/api';
import { useGoogleMaps } from '../contexts/GoogleMapsContext';
import { Heart } from 'lucide-react';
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
        const center = { lat: 11.0168, lng: 76.9558 }; // Coimbatore
        const radiusInM = 50 * 1000; // 50km
        const listingsData = await getFoodListings(center, radiusInM);
        setListings(listingsData);
      } catch (error) {
        console.error('Error fetching food listings:', error);
      }
    };

    fetchListings();
  }, []);

  const onLoad = useCallback(function callback(mapInstance: google.maps.Map) {
    const center = new google.maps.LatLng(11.0168, 76.9558); // Coimbatore
    mapInstance.setCenter(center);
    mapInstance.setZoom(12);
    setMap(mapInstance);
  }, []);

  const onUnmount = useCallback(function callback(map: google.maps.Map) {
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
      const center = { lat: 11.0168, lng: 76.9558 }; // Coimbatore
      const radiusInM = 50 * 1000; // 50km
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
        {(clusterer) =>
          listings.map((listing) => (
            <Marker
              key={listing.id}
              position={listing.coordinates} // GeoPoint is converted to {lat, lng} by geofirestore
              clusterer={clusterer}
              onClick={() => setSelectedListing(listing)}
            />
          ))
        }
      </MarkerClusterer>

      {selectedListing && (
        <InfoWindow
          position={selectedListing.coordinates}
          onCloseClick={() => setSelectedListing(null)}
        >
          <div>
            <h3>{selectedListing.dishName}</h3>
            <p>Servings: {selectedListing.servings}</p>
            <p>Address: {selectedListing.address}</p>
            <button onClick={() => handleClaim(selectedListing.id)}>Claim Food</button>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  ) : <div>Loading...</div>;
};

export default FoodFeedMap;
