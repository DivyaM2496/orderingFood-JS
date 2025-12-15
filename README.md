# 🍲 Food Order List App

## 📌 Overview

The **Food Order List App** is a beginner-friendly web application built using **HTML, CSS, and JavaScript**. It allows users to view a list of ordered food items and cancel individual orders dynamically.

This project demonstrates **dynamic DOM creation**, **event handling**, and **removing elements** from the DOM using JavaScript.

---

## 🧩 Features

* Displays a list of ordered food items
* Each item has a **cancel** button
* Clicking the cancel button removes the item from the list
* Simple, interactive UI

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (DOM Manipulation)
* Bootstrap (for styling)

---

## ⚙️ How It Works

* Orders are stored as objects in an array
* JavaScript loops through the array to create:

  * List items (`li`) for each order
  * Cancel buttons for each item
* Clicking the cancel button:

  * Calls a function to remove the specific list item from the DOM

---

## 📂 Project Structure

```
food-order-list-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🧪 JavaScript Logic

```js
function deleteOrder(orderId) {
  let orderElement = document.getElementById(orderId);
  orderedItemsList.removeChild(orderElement);
}
```

---

## 📚 Concepts Covered

* Arrays of objects
* DOM element creation (`createElement`, `appendChild`)
* Event handling
* Removing DOM elements dynamically

---

## 🚀 Future Improvements

* Add new order functionality
* Save orders using localStorage
* Confirm before canceling an order

---

## 👩‍💻 Author

Created as a practice project to strengthen **JavaScript fundamentals** and **DOM manipulation skills**.

---

⭐ If you find this project useful, feel free to star the repository!
