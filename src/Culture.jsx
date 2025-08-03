import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Photos from './Photos';
import Food from './Food';
import Photo2 from './Photo2';
import DancePhotos from './DancePhotos';
import Culturephotos from './Culturephotos';
import YouTubeSearch from './YouTubeSearch';
export default function Culture() {
  const [query, setQuery] = useState("India");
  const [historyContent, setHistoryContent] = useState("");
  const [cultureContent, setCultureContent] = useState("");
  const [additionalContent, setAdditionalContent] = useState("");
  const [currentCity, setCurrentCity] = useState("India"); // Default to India

  // Fetch data when the component mounts or when `currentCity` changes
  useEffect(() => {
    fetchHistoryAndCultureData(currentCity);
  }, [currentCity]);

  function handleSubmit(e) {
    e.preventDefault();
    setCurrentCity(query);

    axios
      .post('http://localhost:5000/api/set-query', { query })
      .then(() => {
        fetchHistoryAndCultureData(query);
      })
      .catch((err) => {
        console.error('Error saving query:', err);
      });
  }

  function fetchHistoryAndCultureData(city) {
    const historyPrompt = `history of ${city}`;
    const culturePrompt = `culture of ${city}`;

    axios
      .get(`/api/w/api.php?action=opensearch&search=${historyPrompt}&limit=10&namespace=0&format=json`)
      .then((res) => {
        if (res.data[3] && res.data[3][0]) {
          const historyUrl = res.data[3][0];
          fetchContentFromUrl(historyUrl, setHistoryContent);
        } else {
          setHistoryContent("No history information found.");
        }

        if (res.data[3] && res.data[3][1]) {
          const additionalUrl = res.data[3][1];
          fetchContentFromUrl(additionalUrl, setAdditionalContent);
        }
      })
      .catch((err) => {
        console.error(err);
        setHistoryContent("An error occurred while fetching history data.");
      });

    axios
      .get(`/api/w/api.php?action=opensearch&search=${culturePrompt}&limit=10&namespace=0&format=json`)
      .then((res) => {
        if (res.data[3] && res.data[3][0]) {
          const cultureUrl = res.data[3][0];
          fetchContentFromUrl(cultureUrl, setCultureContent);
        } else {
          setCultureContent("No culture information found.");
        }
      })
      .catch((err) => {
        console.error(err);
        setCultureContent("An error occurred while fetching culture data.");
      });
  }

  function fetchContentFromUrl(url, setContent) {
    const pageTitle = url.split('/').pop();

    axios
      .get(`https://en.wikipedia.org/api/rest_v1/page/summary/${pageTitle}`)
      .then((res) => {
        setContent(res.data.extract);
      })
      .catch((err) => {
        console.error(err);
        setContent("An error occurred while fetching content from the Wikipedia page.");
      });
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-lg">
        <h2 className="text-center mb-4">Explore History & Culture</h2>
        <div className="input-group mb-4">
          <input
            type="text"
            className="form-control"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter city"
          />
          <button className="btn btn-danger" onClick={handleSubmit}>
            Search
          </button>
        </div>
        <div className="content-display">
          {historyContent && (
            <div className="mb-4">
              <h3 className="text-primary">History of {currentCity}</h3>
              <p>{historyContent}</p>
            </div>
          )}
          {additionalContent && additionalContent !== "No history information found." && (
            <div className="mb-4">
              <p>{additionalContent}</p>
            </div>
          )}
          {cultureContent && cultureContent !== "No culture information found." && (
            <div className="mb-4">
              <h3 className="text-success">Culture of {currentCity}</h3>
              <p>{cultureContent}</p>
            </div>
          )}
        </div>

        <Photos query={currentCity} onSubmit={handleSubmit} />
        <Food query={currentCity} onSubmit={handleSubmit} />
        <Photo2/>
        <Culturephotos query={currentCity} onSubmit={handleSubmit}/>
        <DancePhotos query={currentCity} onSubmit={handleSubmit}/>
        
      </div>
    </div>
  );
}
