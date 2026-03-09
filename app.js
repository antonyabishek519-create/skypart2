const apiKey = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");

const loading = document.getElementById("loading");
const errorMsg = document.getElementById("errorMsg");
const weatherCard = document.getElementById("weatherCard");

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

const city = cityInput.value.trim();

if(city === ""){
errorMsg.textContent = "Please enter a city name";
weatherCard.style.display = "none";
return;
}

errorMsg.textContent = "";
loading.style.display = "block";
weatherCard.style.display = "none";

try{

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data = await response.json();

cityName.textContent = data.name;
temperature.textContent = `Temperature: ${data.main.temp}°C`;
description.textContent = `Weather: ${data.weather[0].description}`;
humidity.textContent = `Humidity: ${data.main.humidity}%`;

weatherCard.style.display = "block";

}catch(error){

errorMsg.textContent = "Unable to fetch weather. Please check the city name.";

}finally{

loading.style.display = "none";

}

}