const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const text = document.getElementById("message").value;

    if(name === "" || email === "" || subject === "" || text === ""){

        message.innerText = "Please fill all fields!";
        message.style.color = "red";

    }else{

        message.innerText = "Message sent successfully!";
        message.style.color = "#06b6d4";

        form.reset();
    }

});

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

    // Link click pe menu band
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.querySelector("i").classList.add("fa-bars");
            menuToggle.querySelector("i").classList.remove("fa-times");
        });
    });
}