// Select HTML elements
const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const quantityInput = document.getElementById("quantityInput");

const addBtn = document.getElementById("addBtn");

const cartContainer = document.getElementById("cartContainer");
const totalDisplay = document.getElementById("totalDisplay");

// Add button
addBtn.addEventListener("click", addItem);


// Add Item
function addItem(){

    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const quantity = parseInt(quantityInput.value);

    // Validation
    if(name === ""){
        alert("Enter product name");
        return;
    }

    if(price <=0 || isNaN(price)){
        alert("Enter valid price");
        return;
    }

    if(quantity <=0 || isNaN(quantity)){
        alert("Enter valid quantity");
        return;
    }

    // Create cart row
    const item = document.createElement("div");
    item.classList.add("cart-item");

    // Product name
    const productName = document.createElement("span");
    productName.textContent = name;

    // Price
    const productPrice = document.createElement("span");
    productPrice.classList.add("price");
    productPrice.textContent = price.toFixed(2);

    // Quantity
    const productQuantity = document.createElement("span");
    productQuantity.classList.add("quantity");
    productQuantity.textContent = quantity;

    // Buttons container
    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Increase button
    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";
    plusBtn.classList.add("plus-btn");

    // Decrease button
    const minusBtn = document.createElement("button");
    minusBtn.textContent = "-";
    minusBtn.classList.add("minus-btn");

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");

    // Append buttons
    actions.appendChild(plusBtn);
    actions.appendChild(minusBtn);
    actions.appendChild(removeBtn);

    // Append everything
    item.appendChild(productName);
    item.appendChild(productPrice);
    item.appendChild(productQuantity);
    item.appendChild(actions);

    cartContainer.appendChild(item);

    // Clear inputs
    nameInput.value="";
    priceInput.value="";
    quantityInput.value="";

    calculateTotal();
}


// Event Delegation
cartContainer.addEventListener("click",function(event){

    const item = event.target.parentElement.parentElement;

    if(event.target.classList.contains("plus-btn")){
        updateQuantity(item,1);
    }

    if(event.target.classList.contains("minus-btn")){
        updateQuantity(item,-1);
    }

    if(event.target.classList.contains("remove-btn")){
        removeItem(item);
    }

});


// Update Quantity
function updateQuantity(itemElement,change){

    const quantity = itemElement.querySelector(".quantity");

    let currentQuantity = parseInt(quantity.textContent);

    currentQuantity = currentQuantity + change;

    if(currentQuantity<=0){
        removeItem(itemElement);
        return;
    }

    quantity.textContent = currentQuantity;

    calculateTotal();

}


// Remove Item
function removeItem(itemElement){

    itemElement.remove();

    calculateTotal();

}


// Calculate Total
function calculateTotal(){

    const items = document.querySelectorAll(".cart-item");

    let total = 0;

    items.forEach(function(item){

        const price = parseFloat(item.querySelector(".price").textContent);

        const quantity = parseInt(item.querySelector(".quantity").textContent);

        total = total + (price * quantity);

    });

    totalDisplay.textContent = "Total: $" + total.toFixed(2);

}