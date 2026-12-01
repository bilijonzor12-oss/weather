const cards = document.querySelector(".cards");
const pinButtons = document.querySelectorAll(".pin-btn");

pinButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".card");
        card.classList.toggle("pinned");

        if (card.classList.contains("pinned")) {
            button.textContent = "★ Pinned";
            cards.prepend(card);
        } else {
            button.textContent = "☆ Pin";
            cards.append(card);
        }
    });
});
