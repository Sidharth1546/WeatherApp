import { useState,useEffect,useRef } from "react";
import { geo_api,forecast_api } from "./API/axios";

import type { ForecastType,GeoResults,WeatherResponse } from "./types/type";
import "./App.css";

function App() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState<ForecastType | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef=useRef<HTMLInputElement>(null);

  useEffect(()=>{
    inputRef.current?.focus();
  },[]) 

  const fetchWeather = async () => {
    if(!location.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoResponse = await geo_api.get<GeoResults>("/search",{
        params:{
            name:location,
            count:1,
        }
      })
      if (!geoResponse.data.results){
        throw new Error("Location not found");
      }
      const { latitude, longitude,name,country } = geoResponse.data.results[0];

      const forecastResponse = await forecast_api.get<WeatherResponse>("/forecast",{
        params:{
          latitude,
          longitude,
          current_weather:true,
        }
      })
      const current = forecastResponse.data.current_weather;

      if (!current) {
      throw new Error("Current weather not available");
    }

    // console.log("Geo response:", geoResponse.data);
    // console.log("Forecast response:", forecastResponse.data);



      setWeather({
        location:name,
        country,
        temperature:current.temperature,
        windspeed:current.windspeed,
      });
    } catch (err:unknown) {
      setError("Unable to fetch weather data. Please try again.");
    } finally {
      setLoading(false);
    }

      }
      return(
    <div className="container">
        <h1>Weather App</h1>
        <div className="search-box">
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          />
          <button onClick={fetchWeather}>Get Weather</button>
        </div>
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {weather && (
            <div className="weather-info"> 
            <h2>{weather.location}, {weather.country}</h2>
            <p>Temperature: {weather.temperature}°C</p>
            <p>Wind Speed: {weather.windspeed} km/h</p>
            </div>
        )}
    </div>
  );
}

export default App;                 
