// 1. Display a welcome message when the website loads
document.addEventListener("DOMContentLoaded", function () {
    console.log("DevOps Portfolio Website Loaded Successfully!");

    // 2. Select all navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    // 3. Close attention to navigation link clicks
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigated to: " + link.textContent);
        });
    });

    // 4. Add a hover interaction to project cards
    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            card.style.backgroundColor = "#172554";
        });

        card.addEventListener("mouseleave", function () {
            card.style.backgroundColor = "#111c30";
        });
    });
});
