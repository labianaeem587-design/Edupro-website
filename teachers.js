let teachers = document.querySelectorAll(".teacher-card");

teachers.forEach(card => {

    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });

});

let teachers = document.querySelectorAll(".teacher-card");

teachers.forEach(card => {
    card.addEventListener("click", () => {
        // Pehle sab cards se active hatao
        teachers.forEach(t => {
            if(t !== card) t.classList.remove("active");
        });
        // Click wale card ko toggle karo
        card.classList.toggle("active");
    });
});