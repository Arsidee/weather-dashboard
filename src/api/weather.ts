import axios from 'axios';
import type { WeatherData, ForecastDay } from '../types/weather';

const WMO_CODES: Record<number, { description: string; icon: string }> = {
  0:  { description: 'clear sky', icon: '01d' },
  1:  { description: 'mainly clear', icon: '01d' },
  2:  { description: 'partly cloudy', icon: '02d' },
  3:  { description: 'overcast', icon: '04d' },
  45: { description: 'foggy', icon: '50d' },
  48: { description: 'icy fog', icon: '50d' },
  51: { description: 'light drizzle', icon: '09d' },
  53: { description: 'drizzle', icon: '09d' },
  55: { description: 'heavy drizzle', icon: '09d' },
  61: { description: 'light rain', icon: '10d' },
  63: { description: 'rain', icon: '10d' },
  65: { description: 'heavy rain', icon: '10d' },
  71: { description: 'light snow', icon: '13d' },
  73: { description: 'snow', icon: '13d' },
  75: { description: 'heavy snow', icon: '13d' },
  80: { description: 'light showers', icon: '09d' },
  81: { description: 'showers', icon: '09d' },
  82: { description: 'heavy showers', icon: '09d' },
  95: { description: 'thunderstorm', icon: '11d' },
  99: { description: 'thunderstorm with hail', icon: '11d' },
};

function wmo(code: number) {
  return WMO_CODES[code] ?? { description: 'unknown', icon: '01d' };
}

async function geocode(city: string): Promise<{ lat: number; lon: number; name: string; country: string }> {
  const res = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: { name: city, count: 1, language: 'en', format: 'json' },
  });
  if (!res.data.results?.length) throw new Error('City not found');
  const r = res.data.results[0];
  return { lat: r.latitude, lon: r.longitude, name: r.name, country: r.country_code };
}

export async function fetchCurrentWeather(city: string): Promise<WeatherData> {
  const { lat, lon, name, country } = await geocode(city);

  const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: lat,
      longitude: lon,
      current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
      daily: 'temperature_2m_max,temperature_2m_min',
      temperature_unit: 'fahrenheit',
      wind_speed_unit: 'mph',
      forecast_days: 1,
      timezone: 'auto',
    },
  });

  const c = res.data.current;
  const d = res.data.daily;
  const { description, icon } = wmo(c.weather_code);

  return {
    city: name,
    country,
    temp: Math.round(c.temperature_2m),
    feelsLike: Math.round(c.apparent_temperature),
    humidity: c.relative_humidity_2m,
    windSpeed: Math.round(c.wind_speed_10m),
    description,
    icon,
    high: Math.round(d.temperature_2m_max[0]),
    low: Math.round(d.temperature_2m_min[0]),
  };
}

export async function fetchForecast(city: string): Promise<ForecastDay[]> {
  const { lat, lon } = await geocode(city);

  const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: lat,
      longitude: lon,
      daily: 'temperature_2m_max,temperature_2m_min,weather_code',
      temperature_unit: 'fahrenheit',
      forecast_days: 6,
      timezone: 'auto',
    },
  });

  const d = res.data.daily;

  return d.time.slice(1).map((date: string, i: number) => {
    const { description, icon } = wmo(d.weather_code[i + 1]);
    return {
      date,
      high: Math.round(d.temperature_2m_max[i + 1]),
      low: Math.round(d.temperature_2m_min[i + 1]),
      description,
      icon,
    };
  });
}
