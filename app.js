

// document.getElementById("btn").addEventListener('click' , async () =>{


//     let input = document.getElementById("searchInput").value ;
//     let apiKey = 'f75afffbec20118722dfc1b527fb8f04';
//     let url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${apiKey}`;

//    try {

//        let response = await fetch(url);
//        let data = await response.json();

//       let kelvinTemp = data.main.temp;
//       let celsiusTemp = kelvinTemp - 273.15;

//         document.querySelector('h3').textContent = data.name;
//         document.querySelector('h1').textContent = `${celsiusTemp.toFixed(2)}°C`
//         document.querySelector('.details p:nth-child(1)').textContent = `Humidity: ${data.main.humidity}%`
//         document.querySelector('.details p:nth-child(2)').textContent = `Wind: ${data.wind.speed} km/h`


//    } catch (error) {
//         alert('City Not Found try again!')
//    }
// })


const btn = document.getElementById("btn");
const searchInput = document.getElementById("searchInput");

async function getWeather() {
    let input = searchInput.value;
    let apiKey = 'f75afffbec20118722dfc1b527fb8f04';
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${apiKey}`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod !== 200) {
            throw new Error("City not found");
        }

        let kelvinTemp = data.main.temp;
        let celsiusTemp = kelvinTemp - 273.15;

        document.querySelector('h3').textContent = data.name;
        document.querySelector('h1').textContent = `${celsiusTemp.toFixed(2)}°C`;
        document.querySelector('.details p:nth-child(1)').textContent = `Humidity: ${data.main.humidity}%`;
        document.querySelector('.details p:nth-child(2)').textContent = `Wind: ${data.wind.speed} km/h`;

    } catch (error) {
        alert('City Not Found, try again!');
    }
}

// Button click
btn.addEventListener("click", getWeather);

// Enter key press
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});