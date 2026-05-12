import { useState } from 'react';
import { useWeather } from '../hooks/useWeather';
import type { Unit } from '../types';
import { conditionToCaption, toFahrenheit } from '../utils/weatherCodes';
import { Character } from './Character';
import { FloatingHearts } from './FloatingHearts';
import { SkyBackground } from './SkyBackground';
import { SpeechBubble } from './SpeechBubble';
import { TempBalloon } from './TempBalloon';
import { TitleBar } from './TitleBar';

const TABUK = { latitude: 28.3835, longitude: 36.555, locationName: 'Tabuk' };

export function WeatherCard() {
  const [unit, setUnit] = useState<Unit>('C');
  const { data, loading, error } = useWeather(TABUK);

  const tempDisplay =
    data == null ? null : unit === 'C' ? data.tempC : toFahrenheit(data.tempC);

  const condition = data?.condition ?? 'cloudy';
  const isDay = data?.isDay ?? true;
  const caption = data ? conditionToCaption(condition) : 'Loading...';

  const themeClass = isDay ? 'card--day' : 'card--night';

  const handleClose = () => {
    window.electronAPI?.closeApp();
  };

  return (
    <div className={`card ${themeClass}`}>
      <div className="drag-region" />

      <TitleBar unit={unit} onUnitChange={setUnit} onClose={handleClose} />

      <div className="card__body">
        <SkyBackground isDay={isDay} condition={condition} />
        <FloatingHearts />

        <div className="card__stage">
          <TempBalloon
            value={tempDisplay}
            className="temp-heart--primary"
          />
          <Character />
          <TempBalloon
            value={tempDisplay}
            className="temp-heart--secondary"
          />
        </div>

        <SpeechBubble text={caption} />
      </div>

      {loading && !data && <div className="status-line">fetching...</div>}
      {error && data && <div className="status-line status-line--error">offline · showing fallback</div>}
    </div>
  );
}
