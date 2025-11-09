import { useWeather } from './hooks/useWeather';
import { weatherBackgrounds } from './constants/weather';
import Weather from './components/Weather';
import './App.css';

function App() {
  const weather = useWeather();

  const backgroundImage = weather ? weatherBackgrounds[weather.icon] : 'none';

  const styles = {
    background: `linear-gradient(to bottom, #4A90E2, #ffffff), ${backgroundImage}`,
  };

  return (
    <div className="App" style={styles}>
      {weather ? <Weather weather={weather} /> : <p>Loading weather data...</p>}
    </div>
  );
}

export default App;
