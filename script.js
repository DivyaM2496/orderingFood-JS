let itemList = [{
        itemName: "Veg Biryani",
        uniqueNo: 1,
    },
    {
        itemName: "Chicken 65",
        uniqueNo: 2,
    },
    {
        itemName: "Paratha",
        uniqueNo: 3,
    }
];


let orderedItemsList = document.getElementById("orderedItemsList");

function deleteOrder(orderId) {
    let orderElement = document.getElementById(orderId);
    orderedItemsList.removeChild(orderElement);
}

function createOrder(order) {
    let itemId = "item" + order.uniqueNo;
    let buttonId = "button" + order.uniqueNo;

    let orderEl = document.createElement("li");
    orderEl.id = itemId;
    orderEl.textContent = order.itemName;
    orderEl.classList.add("p-3");
    orderedItemsList.appendChild(orderEl);

    let buttonEl = document.createElement("button");
    buttonEl.classList.add("btn", "btn-danger", "ml-4");
    buttonEl.id = buttonId;
    buttonEl.textContent = "cancel";
    buttonEl.onclick = function() {
        deleteOrder(itemId);
    }
    orderEl.appendChild(buttonEl);
}


for (let order of itemList) {
    createOrder(order);
}
