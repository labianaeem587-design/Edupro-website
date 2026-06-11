const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let date = new Date();

const eventDates = [15, 20, 28];

function renderCalendar() {

    calendar.innerHTML = "";

    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const lastDate = new Date(year, month + 1, 0).getDate();

    monthYear.textContent =
        date.toLocaleString("default", {
            month: "long",
            year: "numeric"
        });

    for(let i = 0; i < firstDay; i++){
        const empty = document.createElement("div");
        calendar.appendChild(empty);
    }

    for(let day = 1; day <= lastDate; day++){

        const dayBox = document.createElement("div");

        dayBox.classList.add("day");

        if(eventDates.includes(day)){
            dayBox.classList.add("event-day");
        }

        dayBox.innerText = day;

        calendar.appendChild(dayBox);
    }
}

prevBtn.addEventListener("click", () => {
    date.setMonth(date.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener("click", () => {
    date.setMonth(date.getMonth() + 1);
    renderCalendar();
});

renderCalendar();

// MOBILE MENU TOGGLE
let menuToggle = document.getElementById("menu-toggle");
let navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){
    menuToggle.addEventListener("click", function(){
        navLinks.classList.toggle("active");
        
        let icon = menuToggle.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.querySelector("i").classList.add("fa-bars");
            menuToggle.querySelector("i").classList.remove("fa-times");
        });
    });
}