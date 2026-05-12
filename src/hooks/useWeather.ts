import { useCallback, useEffect, useRef, useState } from 'react';
import type { WeatherState } from '../types';
import { codeToCondition } from '../utils/weatherCodes';

interface UseWeatherOptions {
  latitude: number;
  longitude: number;
  locationName: string;
  refreshMs?: number;
}

const DEFAULT_REFRESH_MS = 10 * 60 * 1000;

export function useWeather({
  latitude,
  longitude,
  locationName,
  refreshMs = DEFAULT_REFRESH_MS,
}: UseWeatherOptions): WeatherState {
  const [data, setData] = useState<WeatherState['data']>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchWeather = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,weather_code,is_day`;

      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const current = json.current ?? {};

      const tempC: number = Math.round(current.temperature_2m ?? 0);
      const weatherCode: number = current.weather_code ?? 0;
      const isDay: boolean = current.is_day === 1 || current.is_day === true;

      setData({
        tempC,
        weatherCode,
        condition: codeToCondition(weatherCode),
        isDay,
        location: locationName,
      });
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
      setError((e as Error).message || 'Failed to fetch weather');
      // graceful fallback so UI still renders
      const hour = new Date().getHours();
      setData({
        tempC: 22,
        weatherCode: 3,
        condition: 'cloudy',
        isDay: hour >= 6 && hour < 19,
        location: locationName,
      });
    } finally {
      setLoading(false);
    }
  }, [latitude, longitude, locationName]);

  useEffect(() => {
    fetchWeather();
    const id = window.setInterval(fetchWeather, refreshMs);
    return () => {
      window.clearInterval(id);
      abortRef.current?.abort();
    };
  }, [fetchWeather, refreshMs]);

  return { data, loading, error, refetch: fetchWeather };
}
