function displayWeatherData(response) {
  let temperatureElement = document.querySelector("#temperature");
  let temperature = response.data.temperature.current;
  let cityElement = document.querySelector("#city");
  let descriptionElement = document.querySelector("#description");
  let humidityElement = document.querySelector("#humidity");
  let windspeedElement = document.querySelector("#wind-speed");
  let timeElement = document.querySelector("#time");
  let date = new Date(response.data.time * 1000);
  let iconElement = document.querySelector("#icon");

  

  timeElement.innerHTML = formatDate(date);
  cityElement.innerHTML = response.data.city;
  descriptionElement.innerHTML = response.data.condition.description;
  humidityElement.innerHTML = `${response.data.temperature.humidity}%`;
  windspeedElement.innerHTML = `${response.data.wind.speed}km/h`;
  temperatureElement.innerHTML = Math.round(temperature);
  iconElement.innerHTML = `<img src="${response.data.condition.icon_url}" class="weather-search-icon" />`;

  getForecast(response.data.city);

}
function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let days = [
    "Sunday", 
    "Monday", 
    "Tuesday", 
    "Wednesday", 
    "Thursday", 
    "Friday", 
    "Saturday"
];
let day = days[date.getDay()];
 return `${day}: ${hours}: ${minutes}`;
}

function searchCity(city) {
  let apiKey = "9ff63064798087c4btf60cfaebaoedd2";
  let apiurl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
  axios.get(apiurl).then(displayWeatherData);
}

function handleSearchSubmit(event) {
  event.preventDefault();
  let searchInput = document.querySelector("#search-form-input");
 
  searchCity(searchInput.value);
}

function formatDay(timestamp) {
  let date = new Date(timestamp * 1000);
  let day = date.getDay();
  let days = ["Wed", "Thur", "Fri", "Sat", "Sun", "Mon", "Tue"];
  return days[day];
}

function getForecast(city) {
  let apiKey = "9ff63064798087c4btf60cfaebaoedd2";
  let apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${city}&key=${apiKey}&units=metric`;
  axios.get(apiUrl).then(displayForecast);
}
function displayForecast(response) {
  let forecastHtml = "";

  response.data.daily.forEach(function (forecastDay, index) {
    if (index < 5) {
  forecastHtml =
    forecastHtml +
    `
    <div class="weather-forecast-day">
  <div class="weather-forecast-date">${formatDay(forecastDay.time)}</div>
 <img src="${forecastDay.condition.icon_url}" class="weather-forecast-icon" />
  <div class="weather-forecast-temperatures">
    <div class="weather-forecast-temperature">
    <strong>${Math.round(forecastDay.temperature.maximum)}°</strong>
  </div>
    <div class="weather-forecast-temperature">${Math.round(forecastDay.temperature.minimum)}°</div>
  </div>
  </div>
  `;
}
});
  
  let forecast = document.querySelector("#forecast");
  forecast.innerHTML = forecastHtml;
}

let searchFormElement = document.querySelector("#search-form");
searchFormElement.addEventListener("submit", handleSearchSubmit);

searchCity("Nairobi");


