const API_KEY = "QGTS9LMGAP5NTWDPHMGN6DTYH"; // <-- replace
const getBtn = document.getElementById('getBtn');
const locBtn = document.getElementById('locBtn');
const cityInput = document.getElementById('city');
const card = document.getElementById('card');

getBtn.addEventListener('click', () => fetchByCity(cityInput.value.trim()));
cityInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') fetchByCity(cityInput.value.trim()); });
locBtn.addEventListener('click', getByLocation);

async function fetchByCity(city) {
  if (!city) { card.innerHTML = '<p>Enter a city name</p>'; return; }
  try {
    card.innerHTML = '<p>Loading…</p>';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch');
    renderWeather(data);
  } catch (err) {
    card.innerHTML = `<p>Error: ${err.message}</p>`;
  }
}

function getByLocation() {
  if (!navigator.geolocation) { card.innerHTML = '<p>Geolocation not supported</p>'; return; }
  card.innerHTML = '<p>Getting your location…</p>';
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      const res = await fetch(url);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to fetch');
      renderWeather(data);
    } catch (err) {
      card.innerHTML = `<p>Error: ${err.message}</p>`;
    }
  }, (err) => {
    card.innerHTML = `<p>Location error: ${err.message}</p>`;
  });
}

function renderWeather(data){
  const icon = data.weather[0].icon; // e.g. "10d"
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  card.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <img class="weather-icon" src="${iconUrl}" alt="${data.weather[0].description}">
    <p><strong>${Math.round(data.main.temp)}°C</strong> — ${data.weather[0].description}</p>
    <p>Feels like: ${Math.round(data.main.feels_like)}°C</p>
    <p>Humidity: ${data.main.humidity}% • Wind: ${data.wind.speed} m/s</p>
  `;
}
