let cards = document.querySelectorAll(".course-card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});

let cards = document.querySelectorAll(".course-card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        // Pehle sab cards se active hatao
        cards.forEach(c => {
            if(c !== card) c.classList.remove("active");
        });
        // Click wale card ko toggle karo
        card.classList.toggle("active");
    });
});