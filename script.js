
function togglePassword(id) {
    let input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}

function signup() {

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(name === "" || phone === "" || password === "" || confirmPassword === ""){
        alert("Please fill all fields");
        return;
    }

    if(phone.length !== 10){
        alert("Phone Number must be 10 digits");
        return;
    }

    if(password !== confirmPassword){
        alert("Passwords do not match");
        return;
    }

    localStorage.setItem("phone", phone);
    localStorage.setItem("password", password);
    localStorage.setItem("name", name);

    alert("Account Created Successfully");

    window.location.href = "login.html";
}
function login(){

    let phone = document.getElementById("loginPhone").value;
    let password = document.getElementById("loginPassword").value;

    let savedPhone = localStorage.getItem("phone");
    let savedPassword = localStorage.getItem("password");

    if(savedPhone === null){
        alert("Invalid Account! Please Sign Up First");
        return;
    }

    if(phone === savedPhone && password === savedPassword){

        alert("Login Successful");

        window.location.href = "dashboard.html";

    }else{

        alert("Incorrect Phone Number or Password");

    }
}
function logout(){

    alert("Logged Out Successfully");

    window.location.href = "login.html";

}
window.onload = function(){


    let userName = localStorage.getItem("name");

    if(userName){
        document.getElementById("welcomeUser").innerHTML =
        "Welcome, " + userName ;
    }
    loadRecentSearches();
    getCurrentLocationWeather();

}

async function getWeather() {

    const city = document.getElementById("cityInput").value;
    document.getElementById("weatherResult").innerHTML = `
<div class="loading">
    Loading Weather...
</div>
`;
    let searches =
JSON.parse(localStorage.getItem("recentSearches")) || [];

if(!searches.includes(city)){
    searches.unshift(city);
}

searches = searches.slice(0,5);

localStorage.setItem(
    "recentSearches",
    JSON.stringify(searches)
);

    const apiKey = "";

    const url =
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    const response = await fetch(url);

    const data = await response.json();

    if(data.error){

    document.getElementById("weatherResult").innerHTML = `
        <div class="weather-popup">
            <h2>❌ City Not Found</h2>
            <p>Please enter a valid city name.</p>
        </div>
    `;

    return;
}

    document.getElementById("weatherResult").innerHTML = `
<div class="weather-popup">

    <img src="${data.current.condition.icon}" class="weather-img">

    <h2>${data.location.name}</h2>

    <h1>${data.current.temp_c}°C</h1>

    <p>${data.current.condition.text}</p>
    <p class="update-time">
    Last Updated: ${data.current.last_updated}
</p>

    <div class="weather-info">

    <div class="info-box">
        <h3>Humidity</h3>
        <p>${data.current.humidity}%</p>
    </div>

    <div class="info-box">
        <h3>Wind</h3>
        <p>${data.current.wind_kph} km/h</p>
    </div>

    <div class="info-box">
        <h3>Feels Like</h3>
        <p>${data.current.feelslike_c}°C</p>
    </div>

</div>

</div>
`;
}
function displayRecentSearches(){

    let searches =
    JSON.parse(localStorage.getItem("recentSearches")) || [];

    let html = "";

    searches.forEach(city => {

        html += `
        <button class="recent-btn"
        onclick="searchRecent('${city}')">
        ${city}
        </button>`;
    });

    document.getElementById("recentSearches").innerHTML = html;
}

function searchRecent(city){

    document.getElementById("cityInput").value = city;

    getWeather();
}
function handleEnter(event){

    if(event.key === "Enter"){
        getWeather();
    }

}
function getCurrentLocationWeather(){

    navigator.geolocation.getCurrentPosition(
        async function(position){

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const apiKey = "";

            const url =
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}`;

            const response = await fetch(url);

            const data = await response.json();

            document.getElementById("weatherResult").innerHTML = `
            <div class="weather-popup">

                <img src="${data.current.condition.icon}" class="weather-img">

                <h2>${data.location.name}</h2>

                <h1>${data.current.temp_c}°C</h1>

                <p>${data.current.condition.text}</p>

                <div class="weather-info">

                    <div class="info-box">
                        <h3>Humidity</h3>
                        <p>${data.current.humidity}%</p>
                    </div>

                    <div class="info-box">
                        <h3>Wind</h3>
                        <p>${data.current.wind_kph} km/h</p>
                    </div>

                    <div class="info-box">
                        <h3>Feels Like</h3>
                        <p>${data.current.feelslike_c}°C</p>
                    </div>

                </div>

            </div>
            `;
        }
    );
}
function toggleRecent(){

    let box = document.getElementById("recentSearches");

    if(box.style.display === "none"){
        box.style.display = "block";
    }else{
        box.style.display = "none";
    }

}
function loadRecentSearches(){

    let searches =
    JSON.parse(localStorage.getItem("recentSearches")) || [];

    let html = "";

    searches.forEach(city => {

        html += `
        <div class="recent-item">

            <span onclick="searchRecent('${city}')">
                ${city}
            </span>

            <span class="delete-btn"
            onclick="deleteRecent('${city}')">
                ❌
            </span>

        </div>
        `;
    });

    document.getElementById("recentSearches").innerHTML = html;
}
function searchRecent(city){

    document.getElementById("cityInput").value = city;

    getWeather();
}

function deleteRecent(city){

    let searches =
    JSON.parse(localStorage.getItem("recentSearches")) || [];

    searches =
    searches.filter(item => item !== city);

    localStorage.setItem(
        "recentSearches",
        JSON.stringify(searches)
    );

    loadRecentSearches();
}
const citySuggestions = [
    "Hyderabad",
    "Warangal",
    "Karimnagar",
    "Nizamabad",
    "Khammam",
    "Ongole",
    "Guntur",
    "Vijayawada",
    "Visakhapatnam",
    "Tirupati",
    "Nellore",
    "Kurnool",
    "Rajahmundry",
    "Kakinada",
    "Tenali"
];

function showSuggestions(){

    let input =
    document.getElementById("cityInput").value.toLowerCase();

    let suggestionsBox =
    document.getElementById("suggestions");

    if(input === ""){
        suggestionsBox.style.display = "none";
        return;
    }

    let filtered =
    citySuggestions.filter(city =>
        city.toLowerCase().startsWith(input)
    );

    let html = "";

    filtered.forEach(city => {

        html += `
        <div class="suggestion-item"
        onclick="selectCity('${city}')">
            ${city}
        </div>`;
    });

    suggestionsBox.innerHTML = html;

    suggestionsBox.style.display =
    filtered.length ? "block" : "none";
}

function selectCity(city){

    document.getElementById("cityInput").value = city;

    document.getElementById("suggestions").style.display = "none";
}