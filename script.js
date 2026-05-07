// dark mode
function toggleDark() {
    document.body.classList.toggle("dark");
}

// animacion cards
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", show);

window.addEventListener("load", show);

function show() {
    cards.forEach(card => {
        let top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 50) {
            card.classList.add("show");
        }
    });
}

function downloadPDF() {
    window.print();
}