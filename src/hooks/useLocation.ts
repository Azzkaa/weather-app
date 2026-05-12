import { useEffect, useState } from 'react';

export interface DetectedLocation {
  latitude: number;
  longitude: number;
  city: string;
}

const FALLBACK: DetectedLocation = {
  latitude: 28.3835,
  longitude: 36.555,
  city: 'Tabuk',
};

const CACHE_KEY = 'weather-app-location-v1';
const CACHE_MAX_AGE_MS = 12 * 60 * 60 * 1000;

interface CacheEntry {
  value: DetectedLocation;
  timestamp: number;
}

function readCache(): DetectedLocation | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry;
    if (Date.now() - parsed.timestamp > CACHE_MAX_AGE_MS) return null;
    return parsed.value;
  } catch {
    return null;
  }
}

function writeCache(value: DetectedLocation) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ value, timestamp: Date.now() })
    );
  } catch {
    // ignore quota / private-mode errors
  }
}

/**
 * Resolves the user's approximate location via IP lookup.
 *
 * Starts with whatever's cached (or Tabuk fallback) so the UI renders
 * instantly, then fires an async lookup against ipwho.is — a free,
 * unlimited, CORS-enabled service that doesn't require an API key.
 *
 * Result is cached for 12h so we're nice to the upstream service and
 * don't pay a network round-trip on every launch.
 */
export function useLocation(): DetectedLocation {
  const [location, setLocation] = useState<DetectedLocation>(
    () => readCache() ?? FALLBACK
  );

  useEffect(() => {
    let cancelled = false;
    const cached = readCache();
    if (cached) return; // fresh enough, skip the lookup

    (async () => {
      try {
        const res = await fetch('https://ipwho.is/');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!data.success) throw new Error(data.message ?? 'lookup failed');
        const next: DetectedLocation = {
          latitude: Number(data.latitude),
          longitude: Number(data.longitude),
          city: typeof data.city === 'string' && data.city ? data.city : 'Here',
        };
        if (cancelled) return;
        setLocation(next);
        writeCache(next);
      } catch {
        // keep current value (cached or fallback) on failure
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return location;
}
