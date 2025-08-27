const apikey = "c48360d8eeb0f620a568fb96dd28d374";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbtn = document.querySelector(".search button");
const searchcity = document.querySelector(".search input");

const weathericon = document.querySelector(".weathericon");

async function weatherapp(city) {

    const response = await fetch( apiurl+ city + `&appid=${apikey}`);
    var data = await response.json();

    console.log(data);

    if (data.cod !== 200) {
        document.querySelector(".City").innerHTML = "City not found!";
        document.querySelector(".Temp").innerHTML = "--";
        document.querySelector(".Humidity").innerHTML = "--";
        document.querySelector(".Wind").innerHTML = "--";
        return;
    }

    document.querySelector(".Temp").innerHTML = Math.round(data.main.temp)+ '°c';
    document.querySelector(".City").innerHTML = data.name;
    document.querySelector(".Humidity").innerHTML = data.main.humidity +'%';
    document.querySelector(".Wind").innerHTML = data.wind.speed +' Km/hr';


    if(data.weather[0].main== "Clouds"){

        weathericon.src = "images/clouds.png";
    }
    else if(data.weather[0].main== "Clear"){

        weathericon.src = "images/clear.png";
    }
    else if(data.weather[0].main== "Drizzle"){

        weathericon.src = "images/drizzle.png";
    }
    else if(data.weather[0].main== "Mist"){

        weathericon.src = "images/mist.png";
    }
    else if(data.weather[0].main== "Rain"){

        weathericon.src = "images/rain.png";
    }
    else if(data.weather[0].main== "Snow"){

        weathericon.src = "images/snow.png";
    }

}

searchbtn.addEventListener('click',() => {

    weatherapp(searchcity.value);
})