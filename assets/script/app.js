const apiKey = "234139f0cc3c61af2f2f4d4cd375498f";
const input = document.getElementById("CITY-INPUT");
const button = document.getElementById("GET-WEATHER");
const result = document.getElementById("RESULT");
const body = document.body;

button.addEventListener('click', () => {
    const city = input.value.trim();
    if (city === "") {
        result.innerHTML = "Please enter a city 😅"
        return;
    }

    result.innerHTML = "Fetching weather... ⌛";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(Response => {
        if(!Response.ok) throw new Error("City not found");
        return Response.json();
    })
    .then(data => {
        const temp = data.main.temp;
        const weather = data.weather[0].main;
        const icon = getWeatherIcon(weather);

        result.innerHTML = `
            <div class="icon">${icon}</div>
            <h2>${data.name.toUpperCase()}</h2>
            <p class="temp">${temp}°C | ${weather}</p>
        `;

        updateBackground(weather);
    })
    .catch(err => {
        result.innerHTML = `
            <p>❌ City not found</p>
            <small> check spelling or try another city</small>
        `;
        body.style.background = "linear-gradient(to top, rgb(120, 234, 228), rgb(255, 174, 199))"; //default
    });
    input.value = "";
});

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        button.click();
    }
});

function getWeatherIcon(weather) {
    switch(weather.toLowerCase()) {
        case "clouds": return "☁️";
        case "rain": return "🌧️";
        case "drizzle": return "🌦️";
        case "clear": return "☀️";
        case "thunderstorm": return "⛈️";
        case "snow": return "❄️";
        case "mist":
        case "fog": return "🌫️";
        default: return "🌈";
    }
}

function updateBackground(weather) {
    switch(weather.toLowerCase()) {
        case "clouds":
            body.style.background = "linear-gradient(to top, #d7d2cc, #304352)";
            break;
        case "rain":
        case "drizzle":
            body.style.background = "linear-gradient(to top, #4e54c8, #8f94fb)";
            break;
        case "clear":
            body.style.background = "linear-gradient(to top, #fbc2eb, #a6c1ee)";
            break;
        case "thunderstorm":
            body.style.background = "linear-gradient(to top, #141e30, #243b55)";
            break;
        case "snow":
            body.style.background = "linear-gradient(to top, #e0eafc, #cfdef3)";
            break;
        case "mist":
        case "fog":
            body.style.background = "linear-gradient(to top, #bdc3c7, #2c3e50)";
            break;
       default:
            body.style.background = "linear-gradient(to top, #a8edea, #fed6e3)";
    }
}