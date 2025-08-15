const inputs = document.getElementById("Wheather_inputs");
const search_button = document.getElementById("search_btn");
const search_images = document.querySelector(".cloud_img");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind_speed");
const weatherimages = document.querySelector(".cloud_img");
const loacation_not_found = document.querySelector(".loacation_not_found");
const weather_body = document.querySelector(".weather_body")

async function Check_Weather(city) {
    const api_key = "8e915e6d3063db59e63fc3ee7b559b07"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;

    const weather_data = await fetch(`${url}`).then(response => response.json());
    if (weather_data.cod === "404") {
        loacation_not_found.style.display = "flex";
        weather_body.style.display = "none";
    }
    else{
         loacation_not_found.style.display = "none";
        weather_body.style.display = "flex";
    }

    temperature.innerHTML = `${Math.round(weather_data.main.temp)}°C`;

    description.innerHTML = `${weather_data.weather[0].description}`;

  humidity.innerHTML = `${(weather_data.main.humidity)}%`;

    wind.innerHTML = `${weather_data.wind.speed}`;

    switch (weather_data.weather[0].main) {
        case "Clouds":
            weatherimages.src = "./assets/cloud.png";
            break;
        case "Clear":
            weatherimages.src = "./assets/clear.png";
            break;
    
        case "Rain":
            weatherimages.src = "./assets/rain.png";
            break;
    
        case "Mist":
            weatherimages.src = "./assets/mist.png";
            break;
        case "Snow":
            weatherimages.src = "./assets/snow.png";
            break;
    
      
    }
    console.log(weather_data);

    // inputs.value = "";
    
}
search_button.addEventListener("click" ,()=>{
    Check_Weather(inputs.value);
})
// const inputs = document.getElementById("inputs");
// const api = "8e915e6d3063db59e63fc3ee7b559b07";
// async function Check_Weather() {
// try {
//     const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inputs.value}&appid=${api}&units=metric`)
//     let data = await response.json();
//     console.log(data);
    
    
// } catch (error) {
    
// }
// }