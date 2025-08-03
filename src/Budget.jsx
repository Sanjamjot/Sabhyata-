import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import { GoogleGenerativeAI } from "@google/generative-ai";
import './Budget.css';  // Import custom styles

// Initialize the Google Generative AI
const genAI = new GoogleGenerativeAI("AIzaSyD9FzSHQEDi5iVQGlwPuVU2gwt3UBqL1Ck");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export default function Budget() {
  const [query, setQuery] = useState("");
  const [days, setDays] = useState(2);
  const [hotelType, setHotelType] = useState("budget");
  const [people, setPeople] = useState(2);
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const prompt = `Tell me the approximate budget for my trip to ${query} for ${days} days, staying in ${hotelType} hotels, for ${people} people. Provide the answer with minimum and maximum limits in two words only IN RUPEES.`;
    
    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text();  // Assume it returns the text directly
      setResponse(text);
    } catch (error) {
      console.error("Error generating response:", error);
      setResponse("Failed to generate a response. Please try again.");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Trip Budget Estimator</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="mb-3">
            <p><b>Enter your Destination</b></p>
            <input
              type="text"
              className="form-control"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <p><b>Select your hotel preferences</b></p>
            <select
              className="form-select"
              value={hotelType}
              onChange={(e) => setHotelType(e.target.value)}
            >
              <option value="budget">Budget Hotel</option>
              <option value="mid-range">Mid-Range Hotel</option>
              <option value="luxury">Luxury Hotel</option>
            </select>
          </div>

          <div className="mb-3">
            <div className="row">
              <div className="col-md-6 mb-3">
                <p><b>Enter the number of days</b></p>
                <input
                  type="number"
                  className="form-control"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  placeholder="Number of days"
                  min="1"
                />
              </div>

              <div className="col-md-6 mb-3">
                <p><b>Enter the number of travellers</b></p>
                <input
                  type="number"
                  className="form-control"
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                  placeholder="Number of people"
                  min="1"
                />
              </div>
            </div>
          </div>

          <button className="btn btn-primary w-100 mb-3" onClick={handleSubmit}>
            Generate Budget
          </button>

          {response && (
            <div className="response-box p-3 mt-4">
              <h5>Estimated Budget:</h5>
              <p>{response}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
