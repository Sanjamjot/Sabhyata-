import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Photos({ query }) {``
  const [images, setImages] = useState([]);
  const unsplashAccessKey = "G4EF5bFixEFpv3EE1F680VcuHJ8yi1Gvf-_mZ46DNjk"; // Replace with your Unsplash Access Key
  const endpoint = `https://api.unsplash.com/search/photos?client_id=${unsplashAccessKey}&query=`;


  useEffect(() => {
    if (query) {
      const url = endpoint + encodeURIComponent(`${query} monuments`);
      axios.get(url)
        .then((res) => {
          console.log(res.data.results);
          setImages(res.data.results);
        })
        .catch((err) => {
          console.error('Error fetching images:', err);
        });
    }
  }, [query]); // Fetch images whenever the `query` prop changes

  const displayedImages = images.slice(0, 9);

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-lg">
        <h2 className="text-center mb-4">Image Gallery</h2>
        <p className="text-center">The image gallery for: <strong>{query}</strong></p>
        <div className="row">
          {displayedImages.map((image, index) => (
            <div className="col-md-4 py-5" key={index}>
              <img
                className="w-100"
                src={image.urls.regular}
                alt={image.alt_description || 'Image'}
                height={250}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
