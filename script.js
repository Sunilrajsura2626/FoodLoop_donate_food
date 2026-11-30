
// Current user
const currentUser = localStorage.getItem("foodloopUser") || "USER001";

// HTML elements
const foodContainer = document.getElementById("foodContainer");
const searchInput = document.getElementById("searchInput");
const donationForm = document.getElementById("donationForm");

// Get foods
function getFoods() {
    try {
        return JSON.parse(localStorage.getItem("foodloopFoods") || "[]");
    } catch (error) {
        return [];
    }
}

let foods = getFoods();

// Save foods
function saveFoods() {
    localStorage.setItem(
        "foodloopFoods",
        JSON.stringify(foods)
    );
}

// Display food cards
function displayFoods(foodList) {

    foodContainer.innerHTML = "";

    const availableFoods = foodList.filter(function(food) {
        return !food.claimed;
    });

    if (availableFoods.length === 0) {
        foodContainer.innerHTML = "<p>No food available.</p>";
        return;
    }

    availableFoods.forEach(function(food) {

        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <h3>${food.name}</h3>
            <p>Category: ${food.category}</p>
            <p>Quantity: ${food.quantity}</p>
            <p>Location: ${food.location}</p>
        `;

        // Claim button
        const claimButton = document.createElement("button");

        claimButton.textContent = "Claim Food";
        claimButton.className = "claim-btn";

        claimButton.addEventListener("click", function() {
            claimFood(food.id);
        });

        card.appendChild(claimButton);

        foodContainer.appendChild(card);
    });
}

// Claim food
function claimFood(id) {

    const food = foods.find(function(item) {
        return item.id === id;
    });

    if (!food || food.claimed) {
        alert("This food is already claimed!");
        return;
    }

    food.claimed = true;
    food.claimedBy = currentUser;

    saveFoods();

    alert("Food Claimed Successfully!");

    displayFoods(foods);
}

// Search food
searchInput.addEventListener("input", function() {

    const value = searchInput.value.toLowerCase();

    const filteredFoods = foods.filter(function(food) {

        return !food.claimed && (
            food.name.toLowerCase().includes(value) ||
            food.category.toLowerCase().includes(value) ||
            food.location.toLowerCase().includes(value)
        );
    });

    displayFoods(filteredFoods);
});

// Donate food
donationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newFood = {

        id: Date.now(),

        name: document.getElementById("foodName").value.trim(),

        category: document.getElementById("foodCategory").value,

        quantity: document.getElementById("foodQuantity").value.trim(),

        location: document.getElementById("foodLocation").value.trim(),

        ownerId: currentUser,

        claimed: false,

        claimedBy: null
    };

    if (
        !newFood.name ||
        !newFood.category ||
        !newFood.quantity ||
        !newFood.location
    ) {
        alert("Please fill all fields!");
        return;
    }

    foods.push(newFood);

    saveFoods();

    displayFoods(foods);

    donationForm.reset();

    alert("Food Donated Successfully!");
});
const title = "Share Food. Spread Happiness.";
const description = "Don't waste food. Share food with people in need. Together, let's reduce food waste.";

let titleIndex = 0;
let textIndex = 0;

function typeTitle() {
    if (titleIndex < title.length) {
        document.getElementById("typingTitle").textContent += title.charAt(titleIndex);
        titleIndex++;

        setTimeout(typeTitle, 80);
    } else {
        typeDescription();
    }
}

function typeDescription() {
    if (textIndex < description.length) {
        document.getElementById("typingText").textContent += description.charAt(textIndex);
        textIndex++;

        setTimeout(typeDescription, 35);
    }
}

window.addEventListener("load", function () {
    typeTitle();
});

// Initial display
displayFoods(foods);
