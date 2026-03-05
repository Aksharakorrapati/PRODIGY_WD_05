let currentCity = "Panvel";
let units = "metric";

let city = document.querySelector(".weather__city");
let datetime = document.querySelector(".weather__datetime");
let weather__forecast = document.querySelector(".weather__forecast");
let weather__temperature = document.querySelector(".weather__temperature");
let weather__icon = document.querySelector(".weather__icon");
let weather__minmax = document.querySelector(".weather__minmax");
let weather__realfeel = document.querySelector(".weather__realfeel");
let weather__humidity = document.querySelector(".weather__humidity");
let weather__wind = document.querySelector(".weather__wind");
let weather__pressure = document.querySelector(".weather__pressure");
let weather__search = document.querySelector(".weather__search");
let celsiusUnit = document.querySelector(".unit__celsisus");
let fahrenheitUnit = document.querySelector(".unit__fharenheit");
let weatherLoader = document.querySelector("#weatherLoader");
let errorMessage = document.querySelector("#errorMessage");

weather__search.addEventListener("submit", (e) => {
  let search = document.querySelector(".weather__searchform");
  e.preventDefault();
  
  if (!search.value.trim()) {
    showError("Please enter a city name");
    return;
  }
  
  currentCity = search.value;
  getWeather();
  search.value = "";
});

celsiusUnit.addEventListener("click", (e) => {
  if (units !== "metric") {
    units = "metric";
    updateUnitUI();
    getWeather();
  }
});

celsiusUnit.addEventListener("keypress", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    celsiusUnit.click();
  }
});

fahrenheitUnit.addEventListener("click", (e) => {
  if (units !== "imperial") {
    units = "imperial";
    updateUnitUI();
    getWeather();
  }
});

fahrenheitUnit.addEventListener("keypress", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fahrenheitUnit.click();
  }
});

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add("show");
  setTimeout(() => {
    errorMessage.classList.remove("show");
  }, 4000);
}

function showLoader() {
  weatherLoader.classList.add("show");
}

function hideLoader() {
  weatherLoader.classList.remove("show");
}

function convertCountryCode(country) {
  let regionName = new Intl.DisplayNames(["en"], { type: "region" });
  return regionName.of(country);
}

function convertTimestamp(timestamp, timezone) {
  const convertTimeZone = timezone / 3600;

  const date = new Date(timestamp * 1000);

  const options = {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZone: `Etc/GMT${convertTimeZone >= 0 ? "-" : "+"}${Math.abs(
      convertTimeZone
    )}`,
    hour12: true,
  };
  return date.toLocaleString(options);
}
function getWeather() {
  const API_KEY = "1d9f78e30b2044005ce9938e00c57fb2";
  
  showLoader();
  hideError();
  
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${currentCity}&appid=${API_KEY}&units=${units}`
  )
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      if (data.cod && Number(data.cod) !== 200) {
        showError("City not found. Please try another search.");
        hideLoader();
        return;
      }

      city.innerHTML = `${data.name}, ${convertCountryCode(data.sys.country)}`;
      datetime.innerHTML = convertTimestamp(data.dt, data.timezone);
      weather__forecast.innerHTML = `<p>${data.weather[0].main}</p>`;
      weather__temperature.innerHTML = `${data.main.temp.toFixed()}&deg`;
      weather__icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png" alt="Weather icon for ${data.weather[0].main}">`;
      weather__minmax.innerHTML = `<p>Min: ${data.main.temp_min.toFixed()}&deg</p>
      <p>Max: ${data.main.temp_max.toFixed()}&deg</p>`;
      weather__realfeel.innerHTML = `${data.main.feels_like.toFixed()}&deg`;
      weather__humidity.innerHTML = `${data.main.humidity.toFixed()}%`;
      weather__wind.innerHTML = `${data.wind.speed}${
        units === "imperial" ? "mph" : "m/s"
      }`;
      weather__pressure.innerHTML = `${data.main.pressure}hPA`;
      updateUnitUI();
      hideLoader();
    })
    .catch((error) => {
      console.error("Weather fetch error:", error);
      showError("Unable to fetch weather data. Please check your internet connection.");
      hideLoader();
    });
}

function hideError() {
  errorMessage.classList.remove("show");
}

function updateUnitUI() {
  if (units === "metric") {
    celsiusUnit.classList.add("active");
    fahrenheitUnit.classList.remove("active");
    celsiusUnit.setAttribute("aria-pressed", "true");
    fahrenheitUnit.setAttribute("aria-pressed", "false");
  } else {
    fahrenheitUnit.classList.add("active");
    celsiusUnit.classList.remove("active");
    celsiusUnit.setAttribute("aria-pressed", "false");
    fahrenheitUnit.setAttribute("aria-pressed", "true");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  updateUnitUI();
});