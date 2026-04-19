// 1. Setup variables and paste your key here
const apiKey = "6ca470427bf93a5a1b7b8b8d85e8dcf3";
const btn = document.getElementById("search-btn");
const input = document.getElementById("city-input");

// 2. The Async function (The "Brain")
async function checkWeather() {
  const city = input.value.trim(); // Add trim() to remove whitespace
  
  if (!city) {
    alert("Please enter a city name!");
    return;
  }
  
  // The URL address where the weather data lives
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    // AWAIT: Stop and wait for the server to answer
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // AWAIT: Stop and wait for the data to be converted to JSON
    const data = await response.json();

    console.log("API Response:", data); // Add this to debug

    if (data.cod === "404") {
      alert("City not found! Check your spelling.");
      return;
    }

    // 3. Update the HTML elements with our data
    document.getElementById("weather-info").style.display = "block";
    document.getElementById("city").innerText = data.name || "Unknown City";
    document.getElementById("temp").innerText =
      (data.main && data.main.temp ? Math.round(data.main.temp) + "°C" : "N/A");
    document.getElementById("desc").innerText = 
      (data.weather && data.weather[0] && data.weather[0].description ? data.weather[0].description : "No description");
  } catch (error) {
    console.error("Error fetching weather data:", error);
    alert("Something went wrong! Check the console for details.");
  }
}

// 4. Run the function when the button is clicked
btn.addEventListener("click", checkWeather);