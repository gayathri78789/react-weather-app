import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";
import searchIcon from "../assets/search.png";
import clearicon from "../assets/clear.png";
import rainicon from "../assets/rain.png";
import snowicon from "../assets/snow.png";
import cloudicon from "../assets/cloud.png";
import drizzleicon from "../assets/drizzle.png";
import humidityicon from "../assets/humidity.png";
import windicon from "../assets/wind.png";

const Weather = () => {
  const inputRef = useRef(null); // Ref for input element
  const [weatherData, setWeatherData] = useState(null); // Use null for initial state
  const [city, setCity] = useState(""); // State for input

  const allIcons = {
    "01d": clearicon,
    "01n": clearicon,
    "02d": cloudicon,
    "02n": cloudicon,
    "03d": cloudicon,
    "03n": cloudicon,
    "04d": cloudicon,
    "04n": cloudicon,
    "09d": drizzleicon,
    "09n": drizzleicon,
    "10d": rainicon,
    "10n": rainicon,
    "13d": snowicon,
    "13n": snowicon,
  }; // <-- DO NOT close the component here!

  const search = async (cityName) => {
    if (city === "") {
      alert("Enter a city Name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const res = await fetch(url);
      const data = await res.json();

      if(!res.ok){
        alert(data.message);
        return;
      }
      const icon = allIcons[data.weather[0].icon] || clearicon;

      setWeatherData({
        humidity: data.main.humidity,
        windspeed: data.wind.speed,
        weather: data.weather[0].main,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      setWeatherData(false);
      console.error("Error fetching weather data:", error);
    }
  };

  useEffect(() => {
    search(""); // Default city
  }, []);

  const handleInputChange = (e) => setCity(e.target.value);

  const handleSearch = () => {
    if (city.trim()) search(city);
  };

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={handleInputChange}
        />
        <img src={searchIcon} alt="" onClick={() => search(inputRef.current.value)} />
      </div>
     {weatherData?<>
          <img src={weatherData.icon} alt="" className="weather-icon" />
          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>
          <div className="weather-data">
            <div className="col">
              <img src={humidityicon} alt="" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={windicon} alt="" />
              <div>
                <p>{weatherData.windspeed}</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>:<></>}
    </div>
  );
}

export default Weather;