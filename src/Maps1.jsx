// src/MapComponent.js
import React, { useState, useRef } from 'react';
import { GoogleMap, useJsApiLoader, Marker, StandaloneSearchBox } from '@react-google-maps/api';

// Container style for the Google Map
const containerStyle = {
  width: '100%',
  height: '500px',
};

// Center the map on New Delhi (lat, lng)
const center = {
  lat: 28.6139,
  lng: 77.209,
};

const libraries = ['places']; // Include the 'places' library for the StandaloneSearchBox

const Maps1 = () => {
  const [mapCenter, setMapCenter] = useState(center); 
  const [markerPosition, setMarkerPosition] = useState(center); // State for marker position

  const searchBoxRef = useRef(null); 

 
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyD9FzSHQEDi5iVQGlwPuVU2gwt3UBqL1Ck', // Replace with your actual API key
    libraries, // Include the 'places' library
  });

  // Handle when a place is selected from the search box
  const onPlacesChanged = () => {
    const places = searchBoxRef.current.getPlaces(); // Get the selected places

    if (places.length === 0) {
      return;
    }

    // Get the location of the first selected place
    const { geometry } = places[0];

    if (geometry) {
      const newCenter = {
        lat: geometry.location.lat(),
        lng: geometry.location.lng(),
      };

      // Set the new center for the map and marker
      setMapCenter(newCenter);
      setMarkerPosition(newCenter);
    }
  };

  // Render loading state until the API is loaded
  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={mapCenter}
      zoom={12} // Set the initial zoom level
    >
      {/* StandaloneSearchBox component */}
      <StandaloneSearchBox
        onLoad={(ref) => (searchBoxRef.current = ref)} // Save the reference to searchBoxRef
        onPlacesChanged={onPlacesChanged} // Handle place selection
      >
        <input
          type="text"
          placeholder="Search for places..."
          className="form-control position-absolute top-2 left-2 mt-3"
          style={{
            boxSizing: 'border-box',
            border: '1px solid transparent',
            width: '300px',
            height: '40px',
            padding: '0 12px',
            borderRadius: '4px',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
            fontSize: '16px',
            outline: 'none',
            textOverflow: 'ellipses',
          }}
        />
      </StandaloneSearchBox>

      {/* Marker component to place a marker on the map */}
      <Marker position={markerPosition} />
    </GoogleMap>
  );
};

export default React.memo(Maps1);
