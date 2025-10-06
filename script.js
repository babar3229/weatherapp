// const api = "";

let city = "";
let cityTemp;
let forecastArray = [];
async function fetchLocationData(city) {
  try {
    let rawData = await fetch(
      // `https://dataservice.accuweather.com/locations/v1/cities/search?apikey=${api}&q=${city}`
    );
    let dataJSON = await rawData.json();
    console.log(dataJSON[0].Key);
    let cityKey = dataJSON[0].Key;
    return cityKey;
  } catch (error) {
    console.log(error);
  }
}

async function currentWeather(locationKey) {
  try {
    let rawData = await fetch(
      // `https://dataservice.accuweather.com/currentconditions/v1/${locationKey}?apikey=${api}`
    );
    let dataJSON = await rawData.json();
    // console.log(dataJSON);
    console.log("Current Temp:" + dataJSON[0].Temperature.Metric.Value);
    cityTemp = await dataJSON[0].Temperature.Metric.Value;
  } catch (error) {
    console.log(error.message);
  }
}

async function forecast(locationKey) {
  try {
    let rawData = await fetch(
      // `https://dataservice.accuweather.com/forecasts/v1/daily/5day/${locationKey}?apikey=${api}&metric=true`
    );
    let dataJSON = await rawData.json();
    // console.log(dataJSON.DailyForecasts);
    let arr = dataJSON.DailyForecasts;
    // console.log(
    //   "Minimun Temp:" + dataJSON.DailyForecasts[0].Temperature.Minimum.Value
    // );
    // console.log(
    //   "Maximim Temp:" + dataJSON.DailyForecasts[0].Temperature.Maximum.Value
    // );
    for (let i = 0; i < arr.length; i++) {
      forecastArray.push(dataJSON.DailyForecasts[i].Temperature.Minimum.Value);
      forecastArray.push(dataJSON.DailyForecasts[i].Temperature.Maximum.Value);
    }
  } catch (error) {
    console.log(error.message);
  }
}

// fetchLocationData("lahore").then((m) => {
//   currentWeather(m);
//   forecast(m);
// });

// fetchLocationData("lahore");
// currentWeather("260622");
// forecast("260622");

const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherDisplay = document.getElementById("weatherDisplay");

getWeatherBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (!city) {
    weatherDisplay.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  // Clear previous data
  weatherDisplay.innerHTML = "<p>Loading...</p>";
  cityTemp = "";
  forecastArray = [];

  const locationKey = await fetchLocationData(city);
  await currentWeather(locationKey);
  await forecast(locationKey);

  showWeather(city, cityTemp);
});

function showWeather(city, temp) {
  weatherDisplay.innerHTML = `
    <h2>${city.toUpperCase()}</h2>
    <p><strong>Current Temperature:</strong> ${temp}°C</p>`;
}
