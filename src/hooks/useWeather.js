import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_KEY, BASE_URL, codes, icons } from '../constants/weather';

export const useWeather = () => {
  const [coords, setCoords] = useState(null);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (window.navigator.geolocation) {
      function success({ coords }) {
        const { latitude, longitude } = coords;
        setCoords({ lat: latitude, lon: longitude });
      }
      function error() {
        console.log('Permission denied');
      }

      navigator.geolocation.getCurrentPosition(success, error);
    } else {
      console.log('Geolocation is not supported by this browser.');
    }
  }, []);

  useEffect(() => {
    if (coords) {
      axios
        .get(
          `${BASE_URL}lat=${coords.lat}&lon=${coords.lon}&units=metric&lang=en&appid=${API_KEY}`
        )
        .then((res) => {
          const codeId = res.data.weather[0].id;
          const keys = Object.keys(codes);
          setWeather({
            city: res.data.name,
            country: res.data.sys.country,
            temp: res.data.main.temp,
            description: res.data.weather[0].description,
            icon: icons[keys.find((k) => codes[k].includes(codeId))],
            wind: res.data.wind.speed,
            clouds: res.data.clouds.all,
            pressure: res.data.main.pressure,
          });
        });
    }
  }, [coords]);

  return weather;
};
