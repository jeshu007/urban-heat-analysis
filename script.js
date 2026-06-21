const cityData = {
    chennai: {
        name: "Chennai",
        info: "Population: 7.1 Million | Coastal City | High Urbanization"
    },

    bengaluru: {
        name: "Bengaluru",
        info: "Technology Hub | Moderate Temperature | High Green Cover"
    },

    hyderabad: {
        name: "Hyderabad",
        info: "Rapid Urban Growth | Increasing Surface Temperature"
    },

    kochi: {
        name: "Kochi",
        info: "Coastal City | Water Bodies | High Vegetation"
    }
};

function changeCity() {

    let city = document.getElementById("city").value;

    document.getElementById("cityName").innerHTML =
        cityData[city].name;

    document.getElementById("cityInfo").innerHTML =
        cityData[city].info;

    document.getElementById("satellite").src =
        "images/" + city + "_satellite.jpeg";

    document.getElementById("ndvi").src =
        "images/" + city + "_NDVI.jpeg";

    document.getElementById("lst").src =
        "images/" + city + "_LST.jpeg";
}

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

function updateTime() {
    const now = new Date();

    document.getElementById("datetime").innerHTML =
        now.toLocaleString();
}

setInterval(updateTime, 1000);

window.onload = function () {
    changeCity();
    updateTime();
};
document.addEventListener("DOMContentLoaded", function() {

    const images = document.querySelectorAll("img");

    images.forEach(function(img) {

        img.addEventListener("click", function() {

            window.open(this.src, "_blank");

        });

    });

});