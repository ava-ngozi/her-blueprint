
// HER BLUEPRINT
// Digital Museum of Black Women in Innovation

const exhibitionHalls = [
    {
        number: "01",
        id: "aerospace",
        title: "Space & Aerospace",
        description:
            "Discover the women whose calculations, engineering, and research helped humanity reach beyond Earth."
    },
    {
        number: "02",
        id: "computing",
        title: "Computing & Communications",
        description:
            "Explore the innovators behind digital communication, navigation, and computing technologies."
    },
    {
        number: "03",
        id: "medicine",
        title: "Medicine & Biomedical Innovation",
        description:
            "Meet the inventors and scientists whose discoveries transformed healthcare and improved lives."
    },
    {
        number: "04",
        id: "mechanical",
        title: "Mechanical Inventions",
        description:
            "Discover ingenious solutions to everyday problems that changed how people live and work."
    },
    {
        number: "05",
        id: "electronics",
        title: "Electronics & Optics",
        description:
            "Explore groundbreaking contributions to imaging, electrical systems, and optical technology."
    },
    {
        number: "06",
        id: "chemistry",
        title: "Chemistry & Materials",
        description:
            "Investigate the discoveries and experiments that expanded our understanding of the material world."
    }
];

// Generate exhibition cards


function renderExhibits() {

    const grid = document.getElementById("exhibit-grid");

    grid.innerHTML = exhibitionHalls.map(hall => `

        <a
            class="exhibit-card"
            id="${hall.id}"
            href="museum.html?category=${hall.id}"
        >

            <span class="exhibit-number">
                EXHIBITION / ${hall.number}
            </span>

            <h3>${hall.title}</h3>

            <p>${hall.description}</p>

            <span class="exhibit-status">
                ENTER EXHIBITION →
            </span>

        </a>

    `).join("");
}


// Mobile navigation

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Automatically update copyright year

document.getElementById("year").textContent =
    new Date().getFullYear();

// Initialize the museum

renderExhibits();

console.log("Her Blueprint Museum initialized.");
