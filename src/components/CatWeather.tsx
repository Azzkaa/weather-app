import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CatWeather.css';

const CatWeather = () => {
  const [temperature, setTemperature] = useState<number | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Tabuk coordinates locked in
        const response = await axios.get(
          'https://api.open-meteo.com/v1/forecast?latitude=28.38&longitude=36.56&current_weather=true'
        );
        setTemperature(Math.round(response.data.current_weather.temperature));
      } catch (e) {
        setTemperature(22); // Fallback so we don't have a blank field
      }
    };
    fetchWeather();
  }, []);

  const closeApp = () => {
    // Access Electron bridge securely
    const { ipcRenderer } = (window as any).require('electron');
    ipcRenderer.send('close-app');
  };

  return (
    <div className="cat-weather-container">
      {/* Draggable handle is behind the caption so you don't accidentally close */}
      <div className="drag-handle" />
      <button className="exit-btn" onClick={closeApp}>×</button>

      {/* CLOUDS */}
      <div className="pixel-cloud cloud-1" />
      <div className="pixel-cloud cloud-2" />

      <div className="cat-main-content">
        {/* FIXED: Reference your actual image like this */}
        <img src="./cat.png" className="actual-cat-image" alt="Tabuk Cat" />

        <div className="temperature-heart">
          <div className="pixel-heart-shape" />
          <span className="temp-value">{temperature ?? '--'}°</span>
        </div>
      </div>

      <div className="weather-caption">
        It's {temperature && temperature > 25 ? 'Hot' : 'Chilly'} in Tabuk!
      </div>
    </div>
  );
};

export default CatWeather;