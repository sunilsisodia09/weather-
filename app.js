// Replace with your OpenWeatherMap API key
const apiKey = "823164b801a4b54161578a8c5db0a166";

async function getWeather(city) {
  const weatherDiv = document.getElementById("weather");

  try {
    let url = "";

    if (city) {
      // Search by city name
      url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    } else {
      // Search by current location
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude, longitude } = position.coords;
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found or location error");
    }

    const data = await response.json();

    // Extract data
    const { name } = data;
    const { temp, humidity } = data.main;
    const { description, icon } = data.weather[0];

    weatherDiv.innerHTML = `
      <h2>${name}</h2>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
      <p>🌡 Temperature: ${temp}°C</p>
      <p>💧 Humidity: ${humidity}%</p>
      <p>🌥 Condition: ${description}</p>
    `;
  } catch (error) {
    document.getElementById("weather").innerHTML =
      "❌ Error: " + error.message;
  }
}

// 📍 Button for manual city search
function searchCity() {
  const city = document.getElementById("city").value;
  if (city) {
    getWeather(city);
  } else {
    document.getElementById("weather").innerHTML =
      "⚠️ Please enter a city name.";
  }
}

// 🌍 Detect weather on page load (current location)
window.onload = () => {
  getWeather(); // no city = use geolocation
};
