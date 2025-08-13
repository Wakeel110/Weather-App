const apiKey="ee8c8b652daf3efd7f33f33fdb8acbd0"; 
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const apiUrl2="https://api.openweathermap.org/data/2.5/weather?q=karachi,pk&APPID=ee8c8b652daf3efd7f33f33fdb8acbd0";


const searchText=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon");



async function checkWeather(city)
{
    const response=await fetch(apiUrl+city+`&appid=${apiKey}`); 

    var data=await response.json();

    console.log(data);
    
    console.log(data.name);

    document.querySelector(".City").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity +"%";
    document.querySelector(".wind").innerHTML=data.wind.speed +"km/h";

    if(data.weather[0].main=="Clouds")
    {
      weatherIcon.src="images/clouds.png.png";
    }
    else if (data.weather[0].main=="Clear"){
         weatherIcon.src="images/clear.png.png";

    }

    else if (data.weather[0].main=="Rain"){
         weatherIcon.src="images/rain.png.png";

    }


    else if (data.weather[0].main=="Drizzel"){
         weatherIcon.src="images/drizzle.png.png";

    }

    else if (data.weather[0].main=="Mist"){
         weatherIcon.src="images/mist.png.png";

    }
    
  
}




searchBtn.addEventListener("click", ()=>{
    checkWeather(searchText.value);
})