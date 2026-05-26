import type { WeatherData } from '../types/weather';

interface Props {
  data: WeatherData;
}

export default function CurrentWeather({ data }: Props) {
  return (
    <div className="current-weather">
      <div className="current-header">
        <div>
          <h2 className="city-name">{data.city}, {data.country}</h2>
          <p className="description">{data.description}</p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
          alt={data.description}
          className="weather-icon"
        />
      </div>

      <div className="temp-display">
        <span className="temp-main">{data.temp}°F</span>
        <span className="temp-range">H: {data.high}° / L: {data.low}°</span>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{data.feelsLike}°F</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{data.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{data.windSpeed} mph</span>
        </div>
      </div>
    </div>
  );
}
