import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Make sure to import Bootstrap CSS

const API_KEY = 'AIzaSyDnFTHSNSUd-0wUC3b2GOAaQgU58w2O5hM'; // Replace with your own YouTube Data API key
const MAX_RESULTS = 6; // Number of videos to fetch

const YouTubeSearch = () => {
  const [query, setQuery] = useState('India');
  const [language, setLanguage] = useState('English'); // Default language
  const [enthusiastType, setEnthusiastType] = useState('Cultural Enthusiasts'); // Default enthusiast type
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setError(null);

    try {
      // Combine query with selected enthusiast type and language
      const searchQuery = `some things to do in ${query} for ${enthusiastType} in ${language}`;

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&q=${encodeURIComponent(
          searchQuery
        )}&part=snippet&type=video&maxResults=${MAX_RESULTS}`
      );
      const data = await response.json();
      setVideos(data.items);
    } catch (err) {
      setError('Failed to fetch videos. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">YouTube Video Search</h1>
      <form className="d-flex justify-content-center align-items-center mb-4" onSubmit={handleSearch}>
        <div className="mr-3">
          <label htmlFor="query" className="form-label">Enter Location</label>
          <input
            type="text"
            id="query"
            className="form-control"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search YouTube videos..."
            style={{ width: '200px' }} // Set a fixed width for consistency
          />
        </div>

        {/* Language Dropdown */}
        <div className="mr-3">
          <label htmlFor="language" className="form-label">Select Language</label>
          <select
            id="language"
            className="form-control"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ width: '150px' }} // Set a fixed width for consistency
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
          </select>
        </div>

        {/* Enthusiast Type Dropdown */}
        <div className="mr-3">
          <label htmlFor="enthusiastType" className="form-label">Select Enthusiast Type</label>
          <select
            id="enthusiastType"
            className="form-control"
            value={enthusiastType}
            onChange={(e) => setEnthusiastType(e.target.value)}
            style={{ width: '200px' }} // Set a fixed width for consistency
          >
            <option value="Cultural Enthusiasts">Cultural Enthusiasts</option>
            <option value="Nature Lovers">Nature Lovers</option>
            <option value="Adventure Seekers">Adventure Seekers</option>
            <option value="Foodies">Foodies</option>
            <option value="Relaxation Seekers">Relaxation Seekers</option>
            <option value="Nightlife Enthusiasts">Nightlife Enthusiasts</option>
            <option value="Shopaholics">Shopaholics</option>
            <option value="Family Travelers">Family Travelers</option>
            <option value="History Buffs">History Buffs</option>
            <option value="Luxury Travelers">Luxury Travelers</option>
            <option value="Photographers">Photographers</option>
            <option value="Solo Travelers">Solo Travelers</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary align-self-end">
          Search
        </button>
      </form>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-danger">{error}</p>}

      {videos.length > 0 && (
        <div className="row">
          {videos.map((video) => (
            <div className="col-md-4 mb-4" key={video.id.videoId}>
              <div className="card">
                <iframe
                  width="100%"
                  height="200"
                  src={`https://www.youtube.com/embed/${video.id.videoId}`}
                  title={video.snippet.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <div className="card-body">
                  <h5 className="card-title">{video.snippet.title}</h5>
                  <p className="card-text">{video.snippet.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default YouTubeSearch;
