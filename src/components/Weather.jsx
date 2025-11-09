import { useState } from 'react';
import './Weather.css';

function Weather({ weather }) {
  const [isFah, setIsFah] = useState(false);

  const temperature = isFah ? (weather.temp * 9) / 5 + 32 : weather.temp;

  return (
    <div className="weather-card">
      <h1>Weather App</h1>
      <p className="city">
        {weather.city}, {weather.country}
      </p>
      <div>
        <span className="icon" role="img" aria-label="icon">
          {weather.icon}
        </span>
        <div>
          <h2 className="description">&quot;{weather.description}&quot;</h2>
          <ul>
            <li>
              Wind speed: <strong>{weather.wind}m/s</strong>
            </li>
            <li>
              Clouds: <strong>{weather.clouds}%</strong>
            </li>
            <li>
              Pressure: <strong>{weather.pressure}hPa</strong>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <h3 className="temperature">
          {Math.ceil(temperature)}
          {isFah ? '°F' : '°C'}
        </h3>
        <button className="change-temp-button" onClick={() => setIsFah(!isFah)}>
          Change to {isFah ? 'Celsius' : 'Fahrenheit'}
        </button>
      </div>
    </div>
  );
}

export default Weather;
