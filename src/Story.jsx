import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import axios from 'axios';

import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI("AIzaSyD9FzSHQEDi5iVQGlwPuVU2gwt3UBqL1Ck");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});

export default function Story() {
  const [query, setQuery] = useState("india");
  const [response, setResponse] = useState(null);

  // const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=AIzaSyBJTTChYQ7NpfuiMzY3nrOFMsLbrLdtBUI";

  const handleSubmit=async(e)=> {
    e.preventDefault();

    const promt = `give me one famous traditional story of  ${query} in detail` ;
    const result = await model.generateContent(promt);
    const response = await result.response;
    const text = response.text();
    setResponse(text);
  }

  return (

    <div className="container">
  
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter your query"
        />
        <button className="btn btn-danger" onClick={handleSubmit}>
          Search
        </button>
      </div>
      <h3>A story about {query}</h3>
      <p>{response}</p>
      
    </div>
  );
}