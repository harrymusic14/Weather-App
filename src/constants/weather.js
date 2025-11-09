export const API_KEY = '638e5ccaac392cb017a067c0bf774413';
export const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather?';

export const codes = {
  thunderstorm: [200, 201, 202, 210, 211, 212, 221, 230, 231, 232],
  drizzle: [300, 301, 302, 310, 311, 312, 313, 314, 321],
  rain: [500, 501, 502, 503, 504, 511, 520, 521, 522, 531],
  snow: [600, 601, 602, 611, 612, 613, 615, 616, 620, 621, 622],
  atmosphere: [701, 711, 721, 731, 741, 751, 761, 762, 771, 781],
  clear: [800],
  clouds: [801, 802, 803, 804],
};

export const icons = {
  thunderstorm: '⛈️',
  drizzle: '🌦️',
  rain: '🌧️',
  snow: '❄️',
  atmosphere: '🌫️',
  clear: '☀️',
  clouds: '☁️',
};

export const weatherBackgrounds = {
  thunderstorm: "url('/images/thunderstorm.gif')",
  drizzle: "url('/images/drizzle.gif')",
  rain: "url('/images/rain.gif')",
  snow: "url('/images/snow.gif')",
  atmosphere: "url('/images/fog.gif')",
  clear: "url('/images/sunny.gif')",
  clouds: "url('/images/cloudy.gif')",
};
