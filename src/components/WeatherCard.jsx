function WeatherCard({ weather }) {
  const iconUrl = weather?.weather?.[0]?.icon || '';

  return (
    <div className="weather-card fade-in">
      <div className="weather-main">
        <div className="weather-info">
          <h2 className="fw-bold mb-1">{weather.name}, {weather.sys?.country}</h2>
          <p className="subtext mb-3 text-capitalize">{weather.weather?.[0]?.description}</p>
          <div className="d-flex align-items-end gap-3">
            <div>
              <h1 className="display-2 fw-bold mb-0">{Math.round(weather.main.temp)}°C</h1>
              <p className="subtext mb-0">Feels like {Math.round(weather.main.feels_like)}°C</p>
            </div>
            <span className="badge gradient-badge rounded-pill py-2 px-3">{weather.weather?.[0]?.main}</span>
          </div>
        </div>

        {iconUrl && (
          <img src={iconUrl} alt={weather.weather[0].description} className="weather-icon" />
        )}
      </div>

      <div className="weather-details row row-cols-1 row-cols-md-3 g-3 mt-4">
        <div className="detail-item col">
          <p className="weather-label mb-2">Humidity</p>
          <h5 className="mb-0">{weather.main.humidity}%</h5>
        </div>
        <div className="detail-item col">
          <p className="weather-label mb-2">Wind Speed</p>
          <h5 className="mb-0">{weather.wind.speed} m/s</h5>
        </div>
        <div className="detail-item col">
          <p className="weather-label mb-2">Pressure</p>
          <h5 className="mb-0">{weather.main.pressure} hPa</h5>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
