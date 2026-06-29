// Weather App with REAL data
// Get your free API key from: https://openweathermap.org/api

var API_KEY = 'e2a18ea6e8240974456f2a4d3bc2915d'; // ← PUT YOUR API KEY HERE

var weatherIcons = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '🌨️',
    'Mist': '🌫️',
    'Fog': '🌫️',
    'Haze': '🌫️',
    'Smoke': '🌫️',
    'Dust': '🌫️',
    'Sand': '🌫️',
    'Ash': '🌫️',
    'Squall': '🌫️',
    'Tornado': '🌪️'
};

// Search city
function searchCity(city) {
    var input = document.getElementById('cityInput');
    if (input) {
        input.value = city;
    }
    getWeather();
}

// Handle Enter key
function handleSearchKey(event) {
    if (event.key === 'Enter') {
        getWeather();
    }
}

// Get weather from API
function getWeather() {
    var input = document.getElementById('cityInput');
    
    if (!input) {
        return;
    }
    
    var city = input.value.trim();
    
    if (!city) {
        alert('Please enter a city name!');
        return;
    }
    
    showLoading();
    
    // API URL
    var url = 'https://api.openweathermap.org/data/2.5/weather?q=' + encodeURIComponent(city) + '&units=metric&appid=' + API_KEY;
    
    // Make API request
    var xhr = new XMLHttpRequest();
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            var data = JSON.parse(xhr.responseText);
            displayWeather(data);
            getForecast(data.coord.lat, data.coord.lon);
        } else if (xhr.status === 404) {
            showError('City not found. Please check the spelling.');
        } else if (xhr.status === 401) {
            showError('Invalid API key. Please check your API key.');
        } else {
            showError('Error getting weather. Please try again.');
        }
    };
    
    xhr.onerror = function() {
        showError('Network error. Please check your internet connection.');
    };
    
    xhr.open('GET', url, true);
    xhr.send();
}

// Get 5-day forecast
function getForecast(lat, lon) {
    var url = 'https://api.openweathermap.org/data/2.5/forecast?lat=' + lat + '&lon=' + lon + '&units=metric&appid=' + API_KEY;
    
    var xhr = new XMLHttpRequest();
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            var data = JSON.parse(xhr.responseText);
            displayForecast(data);
        }
    };
    
    xhr.open('GET', url, true);
    xhr.send();
}

// Show loading
function showLoading() {
    var display = document.getElementById('weatherDisplay');
    if (display) {
        display.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i><p>Loading weather data...</p></div>';
    }
}

// Show error
function showError(message) {
    var display = document.getElementById('weatherDisplay');
    if (display) {
        display.innerHTML = '<div class="error-message"><i class="fas fa-exclamation-circle"></i><p>' + message + '</p></div>';
    }
    
    var forecastSection = document.getElementById('forecastSection');
    if (forecastSection) {
        forecastSection.style.display = 'none';
    }
}

// Display current weather
function displayWeather(data) {
    var display = document.getElementById('weatherDisplay');
    
    if (!display) {
        return;
    }
    
    var weather = data.weather[0];
    var icon = weatherIcons[weather.main] || '🌤️';
    var temp = Math.round(data.main.temp);
    var feelsLike = Math.round(data.main.feels_like);
    var humidity = data.main.humidity;
    var windSpeed = Math.round(data.wind.speed * 3.6); // Convert m/s to km/h
    var description = weather.description;
    var cityName = data.name;
    var country = data.sys.country;
    var pressure = data.main.pressure;
    
    // Get wind direction
    var directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    var windDeg = data.wind.deg || 0;
    var windDir = directions[Math.round(windDeg / 45) % 8];
    
    // Sunrise and sunset
    var sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
    var sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
    
    var html = '';
    html += '<div class="weather-info">';
    html += '<div class="weather-icon">' + icon + '</div>';
    html += '<h2 class="city-name">' + cityName + ', ' + country + '</h2>';
    html += '<div class="temperature">' + temp + '°C</div>';
    html += '<p class="description" style="text-transform: capitalize;">' + description + '</p>';
    html += '<div class="weather-details">';
    html += '<div class="detail-card"><i class="fas fa-temperature-high"></i><div class="detail-label">Feels Like</div><div class="detail-value">' + feelsLike + '°C</div></div>';
    html += '<div class="detail-card"><i class="fas fa-tint"></i><div class="detail-label">Humidity</div><div class="detail-value">' + humidity + '%</div></div>';
    html += '<div class="detail-card"><i class="fas fa-wind"></i><div class="detail-label">Wind</div><div class="detail-value">' + windSpeed + ' km/h ' + windDir + '</div></div>';
    html += '<div class="detail-card"><i class="fas fa-compress"></i><div class="detail-label">Pressure</div><div class="detail-value">' + pressure + ' hPa</div></div>';
    html += '<div class="detail-card"><i class="fas fa-sun"></i><div class="detail-label">Sunrise</div><div class="detail-value">' + sunrise + '</div></div>';
    html += '<div class="detail-card"><i class="fas fa-moon"></i><div class="detail-label">Sunset</div><div class="detail-value">' + sunset + '</div></div>';
    html += '</div>';
    html += '</div>';
    
    display.innerHTML = html;
}

// Display 5-day forecast
function displayForecast(data) {
    var forecastSection = document.getElementById('forecastSection');
    var forecastGrid = document.getElementById('forecastGrid');
    
    if (!forecastSection || !forecastGrid) {
        return;
    }
    
    // Get one forecast per day (every 8th item = 24 hours)
    var dailyForecasts = [];
    var seenDates = {};
    
    for (var i = 0; i < data.list.length; i++) {
        var forecast = data.list[i];
        var date = new Date(forecast.dt * 1000);
        var dateStr = date.toDateString();
        
        if (!seenDates[dateStr] && dailyForecasts.length < 5) {
            seenDates[dateStr] = true;
            dailyForecasts.push(forecast);
        }
    }
    
    var html = '';
    
    for (var j = 0; j < dailyForecasts.length; j++) {
        var day = dailyForecasts[j];
        var date = new Date(day.dt * 1000);
        var dayName = date.toLocaleDateString('en-US', {weekday: 'short'});
        var icon = weatherIcons[day.weather[0].main] || '🌤️';
        var temp = Math.round(day.main.temp);
        
        html += '<div class="forecast-card">';
        html += '<div class="forecast-day">' + dayName + '</div>';
        html += '<div class="forecast-icon">' + icon + '</div>';
        html += '<div class="forecast-temp">' + temp + '°C</div>';
        html += '</div>';
    }
    
    forecastGrid.innerHTML = html;
    forecastSection.style.display = 'block';
}

// Get weather by user's location
function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                var lat = position.coords.latitude;
                var lon = position.coords.longitude;
                getWeatherByCoords(lat, lon);
            },
            function() {
                // If location denied, default to London
                searchCity('London');
            }
        );
    } else {
        searchCity('London');
    }
}

// Get weather by coordinates
function getWeatherByCoords(lat, lon) {
    showLoading();
    
    var url = 'https://api.openweathermap.org/data/2.5/weather?lat=' + lat + '&lon=' + lon + '&units=metric&appid=' + API_KEY;
    
    var xhr = new XMLHttpRequest();
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            var data = JSON.parse(xhr.responseText);
            var input = document.getElementById('cityInput');
            if (input) {
                input.value = data.name;
            }
            displayWeather(data);
            getForecast(lat, lon);
        }
    };
    
    xhr.onerror = function() {
        showError('Error getting location weather');
    };
    
    xhr.open('GET', url, true);
    xhr.send();
}

// Initialize app
window.onload = function() {
    console.log('🌤️ Weather app with REAL data loaded!');
    
    // Try to get user's location, fallback to London
    getLocationWeather();
};