export type Condition =
  | 'sunny'
  | 'cloudy'
  | 'partly-cloudy'
  | 'rainy'
  | 'snowy'
  | 'stormy'
  | 'foggy';

export type Unit = 'C' | 'F';

export interface WeatherData {
  tempC: number;
  weatherCode: number;
  condition: Condition;
  isDay: boolean;
  location: string;
}

export interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}
