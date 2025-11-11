import { useState } from 'react';

function Weather({ weather }) {
  const [isFah, setIsFah] = useState(false);

  const temperature = isFah ? (weather.temp * 9) / 5 + 32 : weather.temp;

  const styles = {
    background: 'linear-gradient(to bottom, #ffffff, #e3f2fd)',
    padding: '20px',
    borderRadius: '15px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    maxWidth: '400px',
    margin: '20px auto',
    fontFamily: 'Roboto, sans-serif',
  };

  const buttonStyles = {
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginTop: '10px',
  };

  return (
    <div style={styles}>
      <h1>Weather App</h1>
      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{weather.city}, {weather.country}</p>
      <div>
        <span role='img' aria-label='icon' style={{ fontSize: '4rem' }}>{weather.icon}</span>
        <div>
          <h2 style={{ fontStyle: 'italic' }}>&quot;{weather.description}&quot;</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li>Wind speed: <strong>{weather.wind}m/s</strong></li>
            <li>Clouds: <strong>{weather.clouds}%</strong></li>
            <li>Pressure: <strong>{weather.pressure}hPa</strong></li>
          </ul>
        </div>
      </div>
      <div>
        <h3 style={{ fontSize: '2rem', margin: '10px 0' }}>{Math.ceil(temperature)}{isFah ? '°F' : '°C'}</h3>
        <button style={buttonStyles} onClick={() => setIsFah(!isFah)}>
          Change to {isFah ? 'Celsius' : 'Fahrenheit'}
        </button>
      </div>
    </div>
  );
}

export default Weather;