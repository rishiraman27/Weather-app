const apikey = "8482037edcfadd993c30817439ff23e9";
const main = document.getElementById("main");
const form = document.getElementById("frm");
const search = document.getElementById("srch");

const URL = (city) => 
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

async function getWeather(city) {
  const response = await fetch(URL(city));
  const respInfo = await response.json();
  addWeather(respInfo);
}

function addWeather(data) {
  const wdesc = data.weather[0].main;
  const tempInCelsius = convertToCel(data.main.temp);  

  const weather = document.createElement("div");
  weather.classList.add("weather");

  weather.innerHTML = `
    <h2>Weather: ${wdesc}</h2>
    <h3>Temperature: ${tempInCelsius}°C</h3>
  `;

  main.innerHTML = "";
  main.appendChild(weather);
}

function convertToCel(K) {
  return Math.floor(K - 273.15);  
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = search.value;
  if (city) {
    getWeather(city);
  }
});
