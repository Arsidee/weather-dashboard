import { useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { fetchCurrentWeather, fetchForecast } from './api/weather';
import type { WeatherData, ForecastDay } from './types/weather';
import './App.css';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(city: string) {
    setLoading(true);
    setError(null);
    try {
      const [currentData, forecastData] = await Promise.all([
        fetchCurrentWeather(city),
        fetchForecast(city),
      ]);
      setWeather(currentData);
      setForecast(forecastData);
    } catch {
      setError('City not found. Please check the spelling and try again.');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather Dashboard</h1>
        <p>Search any city for current conditions and a 5-day forecast</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && <div className="error-message">{error}</div>}

        {weather && (
          <>
            <CurrentWeather data={weather} />
            {forecast.length > 0 && <Forecast days={forecast} />}
          </>
        )}

        {!weather && !error && !loading && (
          <div className="empty-state">
            Search for a city to see the weather
          </div>
        )}
      </main>
    </div>
  );
}
