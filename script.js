// const cityInput = document.getElementById("cityInput");

// const searchBtn = document.getElementById("searchBtn");

// searchBtn.addEventListener("click" , function() {
// console.log(cityInput.value);
// });


// const apiKey = ("ac9e9ef6903f717492270f0fdfc2e045");

// const city = cityInput.value;

// const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

// fetch(url)
//     .then(Response => Response.json())
//     .then(data =>{
//         console.log(data);
//     })
//     .catch(error =>{
//         console.log("Error:", error);

//     });



const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weather = document.getElementById("weather");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const apiKey = "ac9e9ef6903f717492270f0fdfc2e045";

searchBtn.addEventListener("click", function () {

    const city = cityInput.value;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            
        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

            cityName.innerText = data.name;
            temperature.innerText = data.main.temp + "°C";
            weather.innerText = data.weather[0].main;
            humidity.innerText = "💧 Humidity: " + data.main.humidity + "%";
            wind.innerText = "💨 Wind Speed: " + data.wind.speed + " km/h";

            
        })
        .catch(error => {
            console.log("Error:", error);
        });

});



