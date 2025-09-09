 A working demo of API Integration using Flask and the OpenWeatherMap API. The app fetches
 real-time weather data for any city and updates the background dynamically to match the current
 weather (e.g., sunny, cloudy, rainy).
 
 Features
 • Search weather by city or country name
 • Shows Temperature (°C), Humidity (%), and Weather condition
 • Dynamic Backgrounds → background changes according to weather (sunny, rainy, cloudy,
 snow)
 • Error handling for invalid city names
 • Secure API key storage using .env
 
 Project Structure
 weather-api-demo/ 
 app.py # Flask backend
 .env # API key storage
 requirements.txt # Dependencies
 templates/index.html # Main HTML page
 static/style.css # Styles
 static/script.js # Client-side logic
 
 Setup Instructions
 • Clone the repository: https://github.com/kunal1215/weather-api-demo
 • Install dependencies: pip install -r requirements.txt
 • Get a free API Key from OpenWeatherMap
 • Create a .env file with WEATHER_API_KEY=e764f263e86547a0784eb23d72231462
 • Run the app: python app.py
 • Open http://127.0.0.1:5000/ in your browser
 
 How It Works
 • User enters a city or country name
 • JavaScript sends request → /weather?city=CityName
 • Flask backend fetches data from OpenWeatherMap API
 • Response is processed into JSON → {city, temperature, humidity, condition}
 • Weather data is displayed in the UI
 • Background changes dynamically (Sunny, Rainy, Cloudy, Snow)
 
 Challenges & Solutions
 • Invalid city names → Added error handling with clear messages in UI
 • Static files not loading → Fixed by using Flask’s static file handling
 • Dynamic backgrounds → Implemented JavaScript logic to map API condition to backgrounds
 • API key exposure → Secured with .env and python-dotenv
 • Deployment testing → Had to adjust relative paths to ensure CSS/JS loaded correctly
 Outcome
 This project demonstrates an end-to-end API integration with Flask: input (city name) → process
 (API request) → output (weather details + background update). It satisfies the internship
 assignment by connecting to a public API and presenting the data with a user-friendly interface
