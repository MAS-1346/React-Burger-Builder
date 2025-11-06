const INGREDIENT_PRICES = {
    lettuce: 10,
    bacon: 25,
    cheese: 20,
    meat: 40
};

let totalPrice = 0;

const burger = document.querySelector(".burger");
const priceText = document.querySelector(".ingredients p");

function updatePrice() {
    priceText.textContent = `Current price: $${totalPrice}`;
}

function addIngredient(type) {
    const div = document.createElement("div");
    div.classList.add(type, "dynamic"); 
    div.style.marginTop = "5px";
    burger.insertBefore(div, burger.querySelector(".bottombun"));

    totalPrice += INGREDIENT_PRICES[type];
    updatePrice();
}

function removeIngredient(type) {
    const ingredients = burger.querySelectorAll(`.${type}.dynamic`);
    if (ingredients.length > 0) {
        const lastIngredient = ingredients[ingredients.length - 1];
        lastIngredient.remove();
        totalPrice -= INGREDIENT_PRICES[type];
        updatePrice();
    }
}

document.querySelectorAll(".ingredients li").forEach(li => {
    const ingredient = li.firstChild.textContent.trim().toLowerCase();

    li.querySelector(".more").addEventListener("click", () => {
        addIngredient(ingredient);
    });

    li.querySelector(".less").addEventListener("click", () => {
        removeIngredient(ingredient);
    });
});

updatePrice();