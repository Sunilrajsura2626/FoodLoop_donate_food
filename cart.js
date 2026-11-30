
const cartContainer = document.getElementById("cartContainer");

const currentUser = localStorage.getItem("foodloopUser") || "USER001";

function getFoods() {
    try {
        return JSON.parse(localStorage.getItem("foodloopFoods") || "[]");
    } catch (error) {
        return [];
    }
}

function displayCart() {

    const foods = getFoods();

    cartContainer.innerHTML = "";

    const claimedFoods = foods.filter(function(food) {
        return food.claimed && food.claimedBy === currentUser;
    });

    if (claimedFoods.length === 0) {
        cartContainer.innerHTML = "<h3>You have not claimed any food yet!</h3>";
        return;
    }

    claimedFoods.forEach(function(food) {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <h3>${food.name}</h3>
            <p>Category: ${food.category}</p>
            <p>Quantity: ${food.quantity}</p>
            <p>Location: ${food.location}</p>
            <p class="claimed-label">✓ Claimed</p>
        `;

        cartContainer.appendChild(card);
    });
}

displayCart();
