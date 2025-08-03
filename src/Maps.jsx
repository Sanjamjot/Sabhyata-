// src/App.js
import React from 'react';
import Maps1 from './Maps1'; // Import the MapComponent
import 'bootstrap/dist/css/bootstrap.min.css'; // Optional: Bootstrap for styling

function Maps() {
  return (
    <div className="App">

      {/* Main content container */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Search for Places on the Map</h2>
        {/* Render the Google Map component */}
        <Maps1 />
      </div>
    </div>
  );
}

export default Maps;
