import { useState } from "react";
import "./weatherappstyle.css";

function getEmoji(id) {
    if (id >= 200 && id <= 232) return "⛈️";
    if (id >= 300 && id <= 321) return "🌦️";
    if (id >= 500 && id <= 531) return "🌧️";
    if (id >= 600 && id <= 622) return "❄️";
    if (id >= 701 && id <= 741) return "🌫️";
    if (id === 762) return "🌋";
    if (id === 771) return "💨";
    if (id === 781) return "🌪️";
    if (id === 800) return "☀️";
    if (id >= 801 && id <= 804) return "☁️";
    return "";
}

export default function WeatherApp() {
    const [city, setCity] = useState("");
    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;

    async function getWeather() {
        if (!city.trim()) {
            setError("Please enter a city name");
            return;
        }
        setError("");
        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${apiKey}`
            );
            const json = await res.json();

            if (!res.ok) {
                setData(null);
                setError("Error fetching weather");
                return;
            }

            const tempC = (json.main.temp - 273.15).toFixed(0);
            const tempF = ((json.main.temp * 9) / 5 - 459.67).toFixed(0);

            setData({
                tempC,
                tempF,
                desc: json.weather[0].description,
                emoji: getEmoji(json.weather[0].id)
            });
        } catch {
            setData(null);
            setError("Connection error");
        }
    }

    return (<>
        <h1>Weather App ☀️</h1>
        <div className="div1">
        <input
            type="text"
            placeholder="City name"
            id="inputstyle"
            value={city}
            onChange={(e) => setCity(e.target.value)}
        />
        <button id="btn" onClick={getWeather}>Get Weather</button>

        {error && <p id="error_p">{error}</p>}

        {data && (<>
            <h2 id="data_temp">{data.tempF}°F / {data.tempC}℃</h2>
            <div id="data_emoji" style={{ fontSize: "60px" }}>{data.emoji}</div>
            <p id="data_desc">{data.desc}</p>
        </>)}
    </div></>);
}




