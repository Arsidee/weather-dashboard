import type { ForecastDay } from '../types/weather';

interface Props {
  days: ForecastDay[];
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr + 'T12:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function Forecast({ days }: Props) {
  return (
    <div className="forecast">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {days.map((day) => (
          <div key={day.date} className="forecast-card">
            <p className="forecast-date">{formatDate(day.date)}</p>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="forecast-icon"
            />
            <p className="forecast-desc">{day.description}</p>
            <p className="forecast-temps">
              <span className="forecast-high">{day.high}°</span>
              <span className="forecast-low"> / {day.low}°</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
