import axios from 'axios';

const API_BASE = 'http://api.weatherapi.com/v1';
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Map WeatherAPI response to standardized format for UI
function mapWeatherResponse(data) {
  return {
    name: data.location.name,
    sys: {
      country: data.location.country,
    },
    main: {
      temp: data.current.temp_c,
      feels_like: data.current.feelslike_c,
      humidity: data.current.humidity,
      pressure: data.current.pressure_mb,
    },
    weather: [
      {
        main: data.current.condition.text,
        description: data.current.condition.text.toLowerCase(),
        icon: data.current.condition.icon.replace(/^\/\//, 'https://'),
      },
    ],
    wind: {
      speed: data.current.wind_kph / 3.6, // Convert kph to m/s for UI consistency
    },
  };
}

async function getWeather(city) {
  if (!API_KEY) {
    throw new Error('Invalid API key');
  }
  if (!city) {
    throw new Error('City name is required.');
  }

  try {
    const { data } = await api.get('/current.json', {
      params: {
        key: API_KEY,
        q: city,
        aqi: 'no',
      },
    });
    return mapWeatherResponse(data);
  } catch (err) {
    handleAxiosError(err);
  }
}

async function getWeatherByCoords(lat, lon) {
  if (!API_KEY) {
    throw new Error('Invalid API key');
  }

  try {
    const { data } = await api.get('/current.json', {
      params: {
        key: API_KEY,
        q: `${lat},${lon}`,
        aqi: 'no',
      },
    });
    return mapWeatherResponse(data);
  } catch (err) {
    handleAxiosError(err);
  }
}

function handleAxiosError(err) {
  if (err.response) {
    const status = err.response.status;
    const data = err.response.data;

    // WeatherAPI returns error codes in the response - check these first
    if (data?.error?.code === 1006 || data?.error?.code === 1002 || data?.error?.code === 1005) {
      throw new Error('City not found');
    }
    if (data?.error?.code === 1003 || data?.error?.code === 2007) {
      throw new Error('Invalid API key');
    }
    
    // Fallback to status codes
    if (status === 401 || status === 403) {
      throw new Error('Invalid API key');
    }
    if (status === 404) {
      throw new Error('City not found');
    }

    throw new Error(data?.error?.message || 'Something went wrong');
  } else if (err.request) {
    // network
    throw new Error('Network error. Please check your connection.');
  } else {
    throw new Error(err.message || 'Something went wrong');
  }
}

export { getWeather, getWeatherByCoords };
