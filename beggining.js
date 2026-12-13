// Welcome message
console.log("Welcome to TechWorld!");

// Dynamic copyright year
const year = new Date().getFullYear();
const footer = document.querySelector("footer p");
if (footer) {
    footer.textContent = "© " + year + " TechWorld | All Rights Reserved";
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Card hover sound effect (optional light feedback)
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.02)";
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

// Contact form nice feedback
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Thank you! Your message has been received.");
        form.reset();
    });
}