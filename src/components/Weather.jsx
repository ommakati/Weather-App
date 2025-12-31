import React, { useState } from 'react';
import axios from 'axios';
import './Weather.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";


  const searchWeather = async () => {
    if (city.trim() === '') {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.get(API_URL, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric'
        }
      });

      setWeather({
        name: response.data.name,
        country: response.data.sys.country,
        temp: Math.round(response.data.main.temp),
        feelsLike: Math.round(response.data.main.feels_like),
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
        description: response.data.weather[0].description,
        icon: response.data.weather[0].icon,
        pressure: response.data.main.pressure
      });
      setError('');
    } catch (err) {
      setError('City not found. Please try again.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchWeather();
    }
  };

  return (
    <div className="weather-container">
      <div className="weather-card">
        <h1 className="title">Weather App</h1>
        
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            className="search-input"
          />
          <button onClick={searchWeather} className="search-btn">
            <span>🔍</span>
          </button>
        </div>

        {loading && <div className="loader"></div>}

        {error && <p className="error-message">{error}</p>}

        {weather && !loading && (
          <div className="weather-info">
            <div className="location">
              <h2>{weather.name}, {weather.country}</h2>
              <p className="description">{weather.description}</p>
            </div>

            <div className="temperature-display">
              <img
                src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
                alt="weather icon"
                className="weather-icon"
              />
              <div className="temp">{weather.temp}°C</div>
            </div>

            <div className="details-grid">
              <div className="detail-card">
                <span className="detail-icon">🌡️</span>
                <div className="detail-info">
                  <p className="detail-label">Feels Like</p>
                  <p className="detail-value">{weather.feelsLike}°C</p>
                </div>
              </div>

              <div className="detail-card">
                <span className="detail-icon">💧</span>
                <div className="detail-info">
                  <p className="detail-label">Humidity</p>
                  <p className="detail-value">{weather.humidity}%</p>
                </div>
              </div>

              <div className="detail-card">
                <span className="detail-icon">💨</span>
                <div className="detail-info">
                  <p className="detail-label">Wind Speed</p>
                  <p className="detail-value">{weather.windSpeed} m/s</p>
                </div>
              </div>

              <div className="detail-card">
                <span className="detail-icon">🎚️</span>
                <div className="detail-info">
                  <p className="detail-label">Pressure</p>
                  <p className="detail-value">{weather.pressure} hPa</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Weather;
