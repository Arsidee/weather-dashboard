import axios from 'axios';
import type { WeatherData, ForecastDay } from '../types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function fetchCurrentWeather(city: string): Promise<WeatherData> {
  const res = await axios.get(`${BASE_URL}/weather`, {
    params: { q: city, appid: API_KEY, units: 'imperial' },
  });

  const d = res.data;
  return {
    city: d.name,
    country: d.sys.country,
    temp: Math.round(d.main.temp),
    feelsLike: Math.round(d.main.feels_like),
    humidity: d.main.humidity,
    windSpeed: Math.round(d.wind.speed),
    description: d.weather[0].description,
    icon: d.weather[0].icon,
    high: Math.round(d.main.temp_max),
    low: Math.round(d.main.temp_min),
  };
}

export async function fetchForecast(city: string): Promise<ForecastDay[]> {
  const res = await axios.get(`${BASE_URL}/forecast`, {
    params: { q: city, appid: API_KEY, units: 'imperial', cnt: 40 },
  });

  // Group by day and pick the noon-ish entry for each
  const byDay: Record<string, typeof res.data.list> = {};
  for (const entry of res.data.list) {
    const date = entry.dt_txt.split(' ')[0];
    if (!byDay[date]) byDay[date] = [];
    byDay[date].push(entry);
  }

  const today = new Date().toISOString().split('T')[0];

  return Object.entries(byDay)
    .filter(([date]) => date !== today)
    .slice(0, 5)
    .map(([date, entries]) => {
      const highs = entries.map((e: { main: { temp_max: number } }) => e.main.temp_max);
      const lows = entries.map((e: { main: { temp_min: number } }) => e.main.temp_min);
      const mid = entries[Math.floor(entries.length / 2)];
      return {
        date,
        high: Math.round(Math.max(...highs)),
        low: Math.round(Math.min(...lows)),
        description: mid.weather[0].description,
        icon: mid.weather[0].icon,
      };
    });
}
