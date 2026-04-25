import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CatWeather.css';

const CatWeather = () => {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [precipitation, setPrecipitation] = useState<number | null>(null);
  const [isDaytime, setIsDaytime] = useState<boolean>(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          'https://api.open-meteo.com/v1/forecast?latitude=28.38&longitude=36.56&current_weather=true&hourly=precipitation_probability'
        );
        
        const current = response.data.current_weather;
        const hour = new Date().getHours();
        
        // FIX: Get the specific probability for the current hour from the hourly array
        const hourlyProb = response.data.hourly.precipitation_probability[hour];
        
        setTemperature(Math.round(current.temperature));
        setPrecipitation(hourlyProb); // Now this is a real number (0-100)
        
        const day = hour >= 7 && hour <= 18; 
        setIsDaytime(day);
      } catch (e) {
        setTemperature(22);
        setPrecipitation(0);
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
    <div
      className="cat-weather-container"
      style={{ backgroundColor: isDaytime ? '#D8B4FE' : '#4B3F72' }}
    >
      {/* Draggable handle is behind the caption so you don't accidentally close */}
      <div className="drag-handle" />
      <button className="exit-btn" onClick={closeApp}>×</button>

      {/* CLOUDS */}
      {precipitation != null && precipitation > 0 ? (
        precipitation > 5 ? (
          <img src="small_cloud.png" className="cloud-img" alt="Small Cloud" />
        ) : (
          <img src="big_cloud.png" className="cloud-img" alt="Big Cloud" />
        )
      ) : null}

      {/* SUN */}
      {isDaytime && precipitation === 0 && (
        <img src="sun.png" className="sun-img" alt="Sun" />
      )}

      <div className="cat-main-content">
        {/* FIXED: Reference your actual image like this */}
        <img src="cat.png" className="actual-cat-image" alt="Tabuk Cat" />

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