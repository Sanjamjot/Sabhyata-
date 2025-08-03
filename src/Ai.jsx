import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import axios from 'axios';
import './Itinerary.css'; // Custom CSS for additional styling

import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI("AIzaSyD9FzSHQEDi5iVQGlwPuVU2gwt3UBqL1Ck");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const travelerTypes = [
  "Cultural Enthusiasts",
  "Nature Lovers",
  "Adventure Seekers",
  "Foodies",
  "Relaxation Seekers",
  "Nightlife Enthusiasts",
  "Shopaholics",
  "Family Travelers",
  "History Buffs",
  "Luxury Travelers",
  "Photographers",
  "Solo Travelers"
];

export default function Itinerary() {
  const [query, setQuery] = useState("");
  const [days, setDays] = useState(2); // Default to 2 days
  const [travelerType, setTravelerType] = useState(travelerTypes[0]); // Default to the first traveler type
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const prompt = generatePrompt(query, days, travelerType);
      
    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      setResponse(formatResponse(text));
    } catch (error) {
      console.error("Error generating itinerary:", error);
      setResponse("An error occurred while generating the itinerary.");
    }
  };

  const generatePrompt = (destination, days, travelerType) => {
    let prompt = `Plan an itinerary for ${destination} for ${days} days having little focus on my ${travelerType} \n`;
    
    for (let day = 1; day <= days; day++) {
      prompt += `day${day}: [
        "Morning: Activity suggestion for ${travelerType}",
        "Afternoon: Activity suggestion for ${travelerType}",
        "Evening: Activity suggestion for ${travelerType}"
      ],\n`;
    }
    
    return prompt;
  };

  const formatResponse = (text) => {
    return text.split('\n').map((line, index) => {
      const parts = line.split('**');
      return (
        <p key={index} className="itinerary-item">
          {parts.map((part, i) => 
            i % 2 === 1 ? <strong key={i}>{part}</strong> : part
          )}
        </p>
      );
    });
  };

  return (
    <div className="container itinerary-container">
      <div className="input-group my-4">
        <input
          type="text"
          className="form-control"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your destination"
        />
        <input
          type="number"
          className="form-control mx-2"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          placeholder="Number of days"
          min="1"
        />
        <select
          className="form-control mx-2"
          value={travelerType}
          onChange={(e) => setTravelerType(e.target.value)}
        >
          {travelerTypes.map((type, index) => (
            <option key={index} value={type}>
              {type}
            </option>
          ))}
        </select>
        <button className="btn btn-danger" onClick={handleSubmit}>
          Generate Itinerary
        </button>
      </div>
      <div className="itinerary-content">
        {response}
      </div>
    </div>
  );
}
