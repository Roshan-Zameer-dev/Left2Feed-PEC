import React, { useState, useCallback } from 'react';
import { GoogleMap, Marker, Autocomplete } from '@react-google-maps/api';
import { Target, Loader2 } from 'lucide-react';
import { useGoogleMaps } from '../contexts/GoogleMapsContext';

const containerStyle = {
  width: '100%',
  height: '400px'
};

interface LocationPickerProps {
  onLocationSelect: (location: { lat: number; lng: number; address: string }) => void;
}

const GoogleMapsLocationPicker: React.FC<LocationPickerProps> = ({ onLocationSelect }) => {
  const { isLoaded, loadError } = useGoogleMaps();

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [markerPosition, setMarkerPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);

  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const onLoad = useCallback(function callback(mapInstance: google.maps.Map) {
    // Default to a central location if geolocation is not available
    const center = new google.maps.LatLng(11.0168, 76.9558); // Coimbatore
    mapInstance.setCenter(center);
    mapInstance.setZoom(12);
    setMap(mapInstance);

    // Try to get user's current location automatically on load
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          mapInstance.setCenter(newPos);
          setMarkerPosition(newPos);
          reverseGeocode(newPos);
        },
        () => {
          // Handle geolocation error (e.g., user denies permission)
          setMarkerPosition({ lat: 11.0168, lng: 76.9558 });
          reverseGeocode({ lat: 11.0168, lng: 76.9558 });
        },
        { enableHighAccuracy: true }
      );
    } else {
      setMarkerPosition({ lat: 11.0168, lng: 76.9558 });
      reverseGeocode({ lat: 11.0168, lng: 76.9558 });
    }
  }, []);

  const onUnmount = useCallback(function callback(_map: google.maps.Map) {
    setMap(null);
  }, []);

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        map?.panTo(newPos);
        map?.setZoom(15);
        setMarkerPosition(newPos);
        reverseGeocode(newPos);
        setIsLoadingLocation(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        let errorMessage = "Unable to retrieve your location.";
        if (error.code === 1) {
          errorMessage = "Location permission denied. Please enable location access in your browser settings.";
        } else if (error.code === 2) {
          errorMessage = "Location unavailable. Please check your GPS or network connection.";
        } else if (error.code === 3) {
          errorMessage = "Location request timed out.";
        }
        alert(errorMessage);
        setIsLoadingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const onMarkerDragEnd = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const newPos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      setMarkerPosition(newPos);
      reverseGeocode(newPos);
    }
  };

  const onAutocompleteLoad = (autocompleteInstance: google.maps.places.Autocomplete) => {
    setAutocomplete(autocompleteInstance);
  };

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      if (place.geometry && place.geometry.location) {
        const newPos = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };
        map?.panTo(newPos);
        map?.setZoom(15);
        setMarkerPosition(newPos);
        onLocationSelect({ ...newPos, address: place.formatted_address || '' });
      }
    } else {
      console.log('Autocomplete is not loaded yet!');
    }
  };

  const reverseGeocode = (position: { lat: number; lng: number }) => {
    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ location: position }, (results, status) => {
      if (status === 'OK') {
        if (results && results[0]) {
          onLocationSelect({ ...position, address: results[0].formatted_address });
        } else {
          onLocationSelect({ ...position, address: 'Unknown address' });
        }
      } else {
        console.error('Geocoder failed due to: ' + status);

        let errorMessage = '';
        if (status === 'REQUEST_DENIED') {
          errorMessage = 'Geocoding API is not enabled. Using GPS coordinates instead.';
        } else if (status === 'OVER_QUERY_LIMIT') {
          errorMessage = 'API quota exceeded. Using GPS coordinates instead.';
        }

        if (errorMessage) {
          alert(errorMessage);
        }

        // Fallback: Use coordinates as address so the user can still proceed
        const fallbackAddress = `Lat: ${position.lat.toFixed(6)}, Lng: ${position.lng.toFixed(6)}`;
        onLocationSelect({ ...position, address: fallbackAddress });
      }
    });
  };

  if (loadError) {
    return <div>Error loading maps</div>;
  }

  return isLoaded ? (
    <div style={{ position: 'relative' }}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        onLoad={onLoad}
        onUnmount={onUnmount}
      >
        {markerPosition && (
          <Marker position={markerPosition} draggable={true} onDragEnd={onMarkerDragEnd} />
        )}
      </GoogleMap>

      {/* Search Bar */}
      <div style={{ position: 'absolute', top: 10, left: '10px', width: '60%', zIndex: 1 }}>
        <Autocomplete
          onLoad={onAutocompleteLoad}
          onPlaceChanged={onPlaceChanged}
        >
          <input
            type="text"
            placeholder="Search for a location"
            style={{
              boxSizing: `border-box`,
              border: `1px solid transparent`,
              width: `100%`,
              height: `40px`,
              padding: `0 12px`,
              borderRadius: `3px`,
              boxShadow: `0 2px 6px rgba(0, 0, 0, 0.3)`,
              fontSize: `14px`,
              outline: `none`,
              textOverflow: `ellipses`,
            }}
          />
        </Autocomplete>
      </div>

      {/* Current Location Button - Prominent Text Button */}
      <button
        type="button"
        onClick={handleCurrentLocation}
        disabled={isLoadingLocation}
        className="absolute top-[10px] right-[10px] bg-white text-primary-700 font-medium px-4 py-2 h-[40px] rounded shadow-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-200 z-10 flex items-center space-x-2 border border-gray-200"
        title="Use My Current Location"
      >
        {isLoadingLocation ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Target className="h-4 w-4" />
        )}
        <span>Use Current Location</span>
      </button>
    </div>
  ) : <div>Loading...</div>;
};

export default GoogleMapsLocationPicker;
