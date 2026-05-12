import type { Condition } from '../types';

// WMO weather codes used by Open-Meteo.
// https://open-meteo.com/en/docs
export function codeToCondition(code: number): Condition {
  // WMO: 0 = clear, 1 = mainly clear, 2 = partly cloudy, 3 = overcast.
  // "Mainly clear" is still effectively a sunny day.
  if (code === 0 || code === 1) return 'sunny';
  if (code === 2) return 'partly-cloudy';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'foggy';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rainy';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snowy';
  if (code >= 95) return 'stormy';
  return 'cloudy';
}

export function conditionToCaption(condition: Condition): string {
  switch (condition) {
    case 'sunny':
      return "It's Sunny Today!";
    case 'partly-cloudy':
      return "It's a Bit Cloudy!";
    case 'cloudy':
      return "It's Cloudy Today!";
    case 'rainy':
      return "It's Rainy Today!";
    case 'snowy':
      return "It's Snowy Today!";
    case 'stormy':
      return "It's Stormy Today!";
    case 'foggy':
      return "It's Foggy Today!";
  }
}

export function toFahrenheit(c: number): number {
  return Math.round((c * 9) / 5 + 32);
}
