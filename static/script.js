const API_KEY = "e764f263e86547a0784eb23d72231462"; // Replace with your key

async function getWeather() {
  const city = document.getElementById("city").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("result").innerHTML = `<p>❌ City not found</p>`;
      return;
    }

    const weather = {
      temp: data.main.temp,
      humidity: data.main.humidity,
      condition: data.weather[0].description,
    };

    document.getElementById("result").innerHTML = `
      <h3>${city}</h3>
      🌡️ Temperature: ${weather.temp} °C <br>
      💧 Humidity: ${weather.humidity}% <br>
      ☁️ Condition: ${weather.condition}
    `;

    // 🌤 Change background based on weather
    changeBackground(weather.condition);

  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

function changeBackground(condition) {
  let bgUrl = "";

  if (condition.includes("cloud")) {
    bgUrl = "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80')";
  } else if (condition.includes("rain")) {
    bgUrl = "url('https://images.unsplash.com/photo-1503437313881-503a91226419?auto=format&fit=crop&w=1600&q=80')";
  } else if (condition.includes("clear")) {
    bgUrl = "url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80')";
  } else if (condition.includes("snow")) {
    bgUrl = "url('https://images.unsplash.com/photo-1608889175145-5e51a49b7aa1?auto=format&fit=crop&w=1600&q=80')";
  } else if (condition.includes("storm")) {
    bgUrl = "url('https://images.unsplash.com/photo-1500674425229-f692875b0ab7?auto=format&fit=crop&w=1600&q=80')";
  } else {
    // Default gradient
    document.body.style.background = "linear-gradient(-45deg, #1a2a6c, #b21f1f, #fdbb2d, #00c6ff)";
    document.body.style.backgroundSize = "400% 400%";
    document.body.style.animation = "gradient 15s ease infinite";
    return;
  }

  document.body.style.background = `${bgUrl} no-repeat center center fixed`;
  document.body.style.backgroundSize = "cover";
  document.body.style.animation = "none";
}
