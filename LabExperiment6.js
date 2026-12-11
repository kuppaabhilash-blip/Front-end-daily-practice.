async function loadRestaurants() {

    try {

        let response = await fetch("restaurants.json");

        let data = await response.json();

        let output = "";

        for (let i = 0; i < data.length; i++) {

            output += `
                <h3>${data[i].name}</h3>
                <p>Category: ${data[i].category}</p>
                <p>Location: ${data[i].location}</p>
                <hr>
            `;

        }

        document.getElementById("restaurantList").innerHTML = output;

    }
    catch (error) {

        document.getElementById("restaurantList").innerHTML =
            "Error loading restaurant details";

    }

}