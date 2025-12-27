import React, { useState, useEffect, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow, DirectionsRenderer } from '@react-google-maps/api';
import { getVolunteerAssignments, updateFoodListingStatus, assignVolunteerToListing, getFoodListings } from '../lib/firestore';
import { useAuth } from '../contexts/AuthContext';
import { Bike, Navigation, CheckCircle, Package } from 'lucide-react';
import Button from '../components/Button';

const containerStyle = {
  width: '100%',
  height: 'calc(100vh - 4rem)'
};

const libraries: ('places')[] = ['places'];

const VolunteerDashboard: React.FC = () => {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries,
  });

  const { user } = useAuth();
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [activeTab, setActiveTab] = useState<'available' | 'assigned'>('available');
  const [listings, setListings] = useState<any[]>([]);
  const [selectedListing, setSelectedListing] = useState<any | null>(null);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number, lng: number } | null>(null);

  // Get current location on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          // Default to Chennai if blocked
          setCurrentLocation({ lat: 13.0827, lng: 80.2707 });
        }
      );
    }
  }, []);

  const fetchData = useCallback(async () => {
    if (!user || !currentLocation) return;

    try {
      if (activeTab === 'available') {
        // Fetch all listings within 20km
        const allListings = await getFoodListings(currentLocation, 20000);
        // Filter for available ones or ones that need pickup but aren't assigned
        const available = allListings.filter(l =>
          l.status === 'available' ||
          (l.status === 'claimed' && !l.volunteerId)
        );
        setListings(available);
      } else {
        const myAssignments = await getVolunteerAssignments(user.id);
        setListings(myAssignments);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }, [user, activeTab, currentLocation]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onLoad = useCallback(function callback(mapInstance: google.maps.Map) {
    if (currentLocation) {
      mapInstance.setCenter(currentLocation);
    }
    mapInstance.setZoom(12);
    setMap(mapInstance);
  }, [currentLocation]);

  const onUnmount = useCallback(function callback(_map: google.maps.Map) {
    setMap(null);
  }, []);

  const handleAcceptTask = async (listingId: string) => {
    if (!user) return;
    if (confirm('Are you sure you want to accept this delivery task?')) {
      try {
        await assignVolunteerToListing(listingId, user.id);
        alert('Task accepted! Check "My Assignments" tab.');
        setSelectedListing(null);
        setActiveTab('assigned');
      } catch (e) {
        alert('Failed to accept task.');
      }
    }
  };

  const handleStatusUpdate = async (listingId: string, status: 'picked-up' | 'delivered') => {
    try {
      await updateFoodListingStatus(listingId, status);
      fetchData(); // Refresh
      if (status === 'delivered') setSelectedListing(null);
    } catch (error) {
      console.error('Error updating listing status:', error);
    }
  };

  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div className="flex h-[calc(100vh-4rem)] pt-16">
      {/* Sidebar List */}
      <div className="w-1/3 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col z-10">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Volunteer Dashboard</h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('available')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${activeTab === 'available'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}
            >
              Available Tasks
            </button>
            <button
              onClick={() => setActiveTab('assigned')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${activeTab === 'assigned'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}
            >
              My Assignments
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {listings.length === 0 && (
            <div className="text-center text-gray-500 mt-10">
              No {activeTab} listings found nearby.
            </div>
          )}
          {listings.map(l => (
            <div
              key={l.id}
              className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow ${selectedListing?.id === l.id
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                }`}
              onClick={() => {
                setSelectedListing(l);
                map?.panTo(l.location);
                map?.setZoom(15);
              }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{l.dishName}</h3>
                  <p className="text-sm text-gray-500">{l.foodType} • {l.servings}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${l.status === 'available' ? 'bg-green-100 text-green-800' :
                    l.status === 'claimed' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                  }`}>
                  {l.status}
                </span>
              </div>
              <p className="text-sm mt-2 text-gray-600 dark:text-gray-300 truncate">{l.location.address}</p>

              {activeTab === 'assigned' && (
                <div className="mt-3 flex space-x-2">
                  {l.status === 'claimed' && (
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(l.id, 'picked-up');
                      }}
                    >
                      <Package className="w-4 h-4 mr-1" /> Pick Up
                    </Button>
                  )}
                  {l.status === 'picked-up' && (
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStatusUpdate(l.id, 'delivered');
                      }}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" /> Mark Delivered
                    </Button>
                  )}
                </div>
              )}
              {activeTab === 'available' && (
                <div className="mt-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAcceptTask(l.id);
                    }}
                  >
                    <Bike className="w-4 h-4 mr-1" /> Accept Delivery
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 relative">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={currentLocation || { lat: 11.0168, lng: 76.9558 }}
          zoom={12}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={{
            disableDefaultUI: false,
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
          }}
        >
          {/* User Location Marker */}
          {currentLocation && (
            <Marker
              position={currentLocation}
              icon={{
                path: google.maps.SymbolPath.CIRCLE,
                scale: 7,
                fillColor: '#4285F4',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2,
              }}
            />
          )}

          {listings.map((l) => (
            <Marker
              key={l.id}
              position={l.location}
              onClick={() => setSelectedListing(l)}
              icon={{
                url: activeTab === 'assigned' ? 'http://maps.google.com/mapfiles/ms/icons/orange-dot.png' : 'http://maps.google.com/mapfiles/ms/icons/green-dot.png'
              }}
            />
          ))}

          {selectedListing && (
            <InfoWindow
              position={selectedListing.location}
              onCloseClick={() => setSelectedListing(null)}
            >
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold mb-1">{selectedListing.dishName}</h3>
                <p className="text-sm mb-2">{selectedListing.location.address}</p>
                {activeTab === 'available' ? (
                  <button
                    className="bg-primary-600 text-white px-3 py-1 rounded text-sm w-full"
                    onClick={() => handleAcceptTask(selectedListing.id)}
                  >
                    Accept Task
                  </button>
                ) : (
                  <div className="text-sm font-medium text-primary-600">
                    Status: {selectedListing.status}
                  </div>
                )}
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
