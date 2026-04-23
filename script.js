// 1. CONFIGURATION - Your unique key from OpenWeatherMap
const apiKey = "537c103664381eefc2b28624ce402c8d"; 

// 2. UI ELEMENTS
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');

// 3. EVENT LISTENER - Runs when you click the button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        alert("Please enter a city name first!");
    }
});

// 4. THE ASYNC FETCH FUNCTION
async function getWeather(city) {
    // This builds the full request URL
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // Check if the server responded successfully
        if (data.cod === 200) {
            document.getElementById('weather-info').style.display = 'block';
            document.getElementById('city').innerText = data.name;
            document.getElementById('temp').innerText = Math.round(data.main.temp) + "°C";
            document.getElementById('desc').innerText = data.weather[0].description.toUpperCase();
        } else if (data.cod === 401) {
            alert("API Key is still activating or invalid. Please wait 30-60 minutes.");
        } else {
            alert("Error: " + data.message);
        }
    } catch (error) {
        console.error("Connection Failed:", error);
        alert("Could not connect to the weather service.");
    }
}