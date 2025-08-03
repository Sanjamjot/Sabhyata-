import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Weather() {
  const endpoint =
    "http://api.weatherapi.com/v1/forecast.json?key=86c7aa350c32442ba8382121241907&days=3&aqi=yes&alerts=yes&q=";

  const [query, setQuery] = useState("");
  const [data, setData] = useState({ location: "", current: { condition: "" } });
  const [fdata, setFData] = useState([{ day: "", astro: {}, hour: [] }]);

  // Fetch the query from the server when the component mounts
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/get-query")
      .then((res) => {
        const serverQuery = res.data.query || ""; // Default to Amritsar if no query is set
        setQuery(serverQuery);
        fetchWeatherData(serverQuery);
      })
      .catch((err) => {
        console.error("Error fetching query from server:", err);
      });
  }, []);

  // Function to fetch weather data
  function fetchWeatherData(city) {
    const url = endpoint + city;
    axios
      .get(url)
      .then((res) => {
        setData(res.data);
        setFData(res.data.forecast.forecastday);
      })
      .catch((err) => {
        console.error("Error fetching weather data:", err);
      });
  }

  // Function to handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    // Update query on the server
    axios
      .post("http://localhost:5000/api/set-query", { query })
      .then(() => {
        fetchWeatherData(query); // Fetch weather data after setting the query
      })
      .catch((err) => {
        console.error("Error setting query on server:", err);
      });
  }

  return (
    <>
      {/* Weather Search Section */}
      <div className="container mt-5">
        <div className="card p-4 shadow-lg">
          <h2 className="text-center mb-4">Weather Forecast</h2>
          <div className="input-group mb-4">
            <input
              type="text"
              className="form-control"
              placeholder="Type City Name / Pincode"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn-dark" onClick={handleSubmit}>
              Search
            </button>
          </div>

          {/* Weather Information Display */}
          <div className="weather-info">
            <div className="mb-4">
              <h2>
                {data.location.name}, {data.location.region}, {data.location.country}
              </h2>
              <p>Local Time: {data.location.localtime}</p>
              <p className="display-6">
                {data.current.temp_c} &deg;C | {data.current.temp_f} &deg;F
              </p>
              <div>
                <img
                  src={data.current.condition.icon}
                  alt={data.current.condition.text}
                  height={100}
                  width={100}
                />{" "}
                <span className="fs-4 fw-bold">{data.current.condition.text}</span>
              </div>
              {/* Weather Stats Table */}
              <table className="table my-3 table-light table-bordered">
                <tbody>
                  <tr>
                    <td>
                      <p>Feels Like</p>
                      <p className="fw-bold">{data.current.feelslike_c}&deg;C</p>
                    </td>
                    <td>
                      <p>Wind</p>
                      <p className="fw-bold">{data.current.wind_kph} km/h</p>
                    </td>
                    <td>
                      <p>Humidity</p>
                      <p className="fw-bold">{data.current.humidity} %</p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p>UV Index</p>
                      <p className="fw-bold">{data.current.uv} of 11</p>
                    </td>
                    <td>
                      <p>Cloud Cover</p>
                      <p className="fw-bold">{data.current.cloud} %</p>
                    </td>
                    <td>
                      <p>Rain Amount</p>
                      <p className="fw-bold">{data.current.precip_mm} mm</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Forecast Data Display */}
            {fdata.map((d) => (
              <div key={d.date}>
                <h3 className="text-primary">Date: {d.date}</h3>
                <div className="row">
                  {/* Hourly Forecast Table */}
                  <div className="col-8">
                    <table className="table my-3 table-light table-bordered">
                      <thead>
                        <tr>
                          <th>Time</th>
                          <th>Temperature</th>
                          <th>Weather</th>
                          <th></th>
                          <th>Feels Like</th>
                          <th>Wind Speed</th>
                        </tr>
                      </thead>
                      <tbody>
                        {d.hour.map((h) => (
                          <tr key={h.time}>
                            <td>{h.time.substr(10, 6)}</td>
                            <td>{h.temp_c} &deg;C</td>
                            <td>{h.condition.text}</td>
                            <td>
                              <img src={h.condition.icon} alt={h.condition.text} />
                            </td>
                            <td>{h.feelslike_c} &deg;C</td>
                            <td>{h.wind_kph} km/h</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Daily Forecast Table */}
                  <div className="col">
                    <table className="table my-3 table-light table-bordered">
                      <tbody>
                        <tr>
                          <th>Sunrise</th>
                          <td>{d.astro.sunrise}</td>
                        </tr>
                        <tr>
                          <th>Sunset</th>
                          <td>{d.astro.sunset}</td>
                        </tr>
                        <tr>
                          <th>Moonrise</th>
                          <td>{d.astro.moonrise}</td>
                        </tr>
                        <tr>
                          <th>Moonset</th>
                          <td>{d.astro.moonset}</td>
                        </tr>
                        <tr>
                          <th>Max Temperature</th>
                          <td>{d.day.maxtemp_c} &deg;C</td>
                        </tr>
                        <tr>
                          <th>Minimum Temperature</th>
                          <td>{d.day.mintemp_c} &deg;C</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
