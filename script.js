// ======================
// Loader Animation
// ======================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1500);
});


// ======================
// Dark Mode Toggle
// ======================

const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

});


// ======================
// Mobile Menu
// ======================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Close menu after click

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});


// ======================
// AI Trip Planner
// ======================

const generateBtn = document.getElementById("generate");

generateBtn.addEventListener("click", () => {

    const place = document.getElementById("place").value;
    const days = document.getElementById("days").value;
    const type = document.getElementById("type").value;

    const result = document.getElementById("result");


    if(place === "" || days === "") {

        result.innerHTML = 
        "⚠ Please enter destination and days.";

        return;
    }


    result.innerHTML = `
    <h3>🌍 Your ${days} Days Trip to ${place}</h3>
    
    <p>👤 Travel Type: ${type}</p>
    
    <p>✈ Day 1: Arrival, city tour and local food.</p>

    <p>🏞 Day 2: Visit famous attractions and enjoy activities.</p>

    <p>🍽 Day ${days}: Shopping and return journey.</p>

    <p>💰 Estimated daily expense: ₹3000 - ₹7000</p>
    `;
});


// ======================
// Budget Calculator
// ======================

const calculateBtn = document.getElementById("calculate");


calculateBtn.addEventListener("click", () => {

    const travelers = 
    document.getElementById("traveler").value;

    const tripDays =
    document.getElementById("trip-days").value;

    const hotel =
    document.getElementById("hotel").value;


    if(travelers === "" || tripDays === "") {

        alert("Please fill all fields.");
        return;
    }


    const hotelCost =
    hotel * tripDays;

    const foodCost =
    800 * travelers * tripDays;

    const transport =
    500 * travelers * tripDays;


    const total =
    hotelCost + foodCost + transport;


    document.getElementById("total")
    .innerHTML = 
    `Total Budget: ₹${total}`;

});


// ======================
// Trip Schedule Manager
// ======================

const taskInput =
document.getElementById("task");

const addTask =
document.getElementById("add-task");

const list =
document.getElementById("list");


let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];


function displayTasks() {

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        const li =
        document.createElement("li");

        li.innerHTML = `
        ${task}
        <button onclick="removeTask(${index})">
        ❌
        </button>
        `;

        list.appendChild(li);

    });

}


function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


addTask.addEventListener("click", () => {

    if(taskInput.value === "") {

        alert("Enter activity.");
        return;
    }


    tasks.push(taskInput.value);

    saveTasks();

    displayTasks();

    taskInput.value = "";

});


function removeTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();

}


displayTasks();


// ======================
// Contact Form Validation
// ======================

const form =
document.getElementById("form");


form.addEventListener("submit", (e) => {

    e.preventDefault();


    const fields =
    form.querySelectorAll(
        "input, textarea"
    );


    let valid = true;


    fields.forEach(field => {

        if(field.value.trim() === "") {

            field.style.border =
            "2px solid red";

            valid = false;

        } else {

            field.style.border =
            "1px solid #008cff";
        }

    });


    if(valid) {

        alert(
        "✈ Message sent successfully!"
        );

        form.reset();

    }

});


// ======================
// Destination Search
// ======================

const searchInput =
document.querySelector(".search-box input");

const searchBtn =
document.querySelector(".search-box button");


searchBtn.addEventListener("click", () => {

    const value =
    searchInput.value.toLowerCase();


    const cards =
    document.querySelectorAll(".card");


    cards.forEach(card => {

        const text =
        card.innerText.toLowerCase();


        if(text.includes(value)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

});