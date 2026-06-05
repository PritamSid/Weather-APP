import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import Loader from './components/Loader.jsx';
import ErrorAlert from './components/ErrorAlert.jsx';
import { getWeather, getWeatherByCoords } from './services/weatherService.js';

const DEFAULT_CITY = 'Kolkata';

function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('weatherAppTheme');
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('weatherAppTheme', theme);
  }, [theme]);

  useEffect(() => {
    loadWeather(DEFAULT_CITY);
  }, []);

  async function loadWeather(searchCity) {
    setLoading(true);
    setError('');
    try {
      const data = await getWeather(searchCity);
      setWeather(data);
      setCity(searchCity);
    } catch (err) {
      setError(err.message || 'Unable to retrieve weather data.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    if (!city || !city.trim()) {
      setError('Please enter a valid city name.');
      return;
    }
    await loadWeather(city.trim());
  }

  async function handleUseLocation() {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await getWeatherByCoords(latitude, longitude);
          setWeather(data);
          setCity(data.name);
        } catch (geoErr) {
          setError(geoErr.message || 'Unable to fetch location weather.');
          setWeather(null);
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        setError('Unable to access your location. Please allow location access and try again.');
      }
    );
  }

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <div className="app-shell min-vh-100 d-flex align-items-center justify-content-center py-5 px-3">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-9 col-md-10">
            <div className="card weather-shell p-4 p-md-5 shadow-lg border-0">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h1 className="display-6 fw-bold mb-1">Weather App</h1>
                  <p className="mb-0 subtext">Search city, use location, toggle theme.</p>
                </div>
                <button type="button" className="btn btn-outline-primary theme-toggle" onClick={toggleTheme}>
                  {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                </button>
              </div>

              <SearchBar
                city={city}
                setCity={setCity}
                onSearch={handleSearch}
                onUseLocation={handleUseLocation}
                loading={loading}
                theme={theme}
              />

              {loading && <Loader />}

              {!loading && <ErrorAlert message={error} />}

              {!loading && weather && <WeatherCard weather={weather} theme={theme} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
