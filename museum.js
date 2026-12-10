
// HER BLUEPRINT
// Museum Collection Engine

const inventorGrid = document.getElementById("inventor-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const resultCount = document.getElementById("result-count");

const profileModal = document.getElementById("profile-modal");
const profileContent = document.getElementById("profile-content");
const closeModal = document.getElementById("close-modal");

let lastProfileButton = null;

// Generate initials for temporary exhibit artwork

function getInitials(name) {
    const words = name.trim().split(/\s+/);

    return words[0][0] + words[words.length - 1][0];
}

// Create inventor cards

function renderInventors(collection) {

    resultCount.textContent =
        `${collection.length} of ${inventors.length} exhibits`;

    if (collection.length === 0) {
        inventorGrid.innerHTML = `
            <div class="empty-state">
                <h3>No exhibits found.</h3>
                <p>Try another search or exhibition hall.</p>
            </div>
        `;

        return;
    }

    inventorGrid.innerHTML = collection.map(person => `
        <article class="inventor-card">

            <div class="inventor-art" aria-hidden="true">
                ${getInitials(person.name)}

                <span class="art-year">
                    ${person.year}
                </span>
            </div>

            <div class="inventor-details">

                <span class="inventor-field">
                    ${person.field}
                </span>

                <h3>${person.name}</h3>

                <p>${person.contribution}</p>

                <button
                    class="view-profile"
                    data-id="${person.id}"
                    aria-label="Explore ${person.name}'s exhibit"
                >
                    Explore Exhibit →
                </button>

            </div>
        </article>
    `).join("");
}

// Search and filter the collection

function filterInventors() {

    const query = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filtered = inventors.filter(person => {

        const matchesCategory =
            category === "all" ||
            person.category === category;

        const searchableText = [
            person.name,
            person.field,
            person.contribution,
            person.biography,
            person.then,
            person.now,
            person.impact,
            person.year
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(query);

        return matchesCategory && matchesSearch;
    });

    renderInventors(filtered);
}

// Display individual inventor profiles

function openProfile(id) {

    const person = inventors.find(item => item.id === id);

    if (!person) return;

    profileContent.innerHTML = `
        <div class="profile-heading">

            <p class="eyebrow">
                THE HER BLUEPRINT ARCHIVE
            </p>

            <h2 id="profile-title">${person.name}</h2>

            <p class="profile-subtitle">
                ${person.field}
            </p>

        </div>

        <div class="profile-body">

            <p class="profile-type">
                ${person.type.toUpperCase()}
            </p>

            <p>${person.biography}</p>

            <h3>Her Contribution</h3>

            <p>${person.contribution}</p>

            <h3>Then vs. Now</h3>

            <div class="comparison-grid">

                <div class="comparison-card">

                    <p class="comparison-label">
                        THE HISTORICAL INNOVATION
                    </p>

                    <p>${person.then}</p>

                </div>

                <div class="comparison-card modern">

                    <p class="comparison-label">
                        THE MODERN CONNECTION
                    </p>

                    <p>${person.now}</p>

                </div>

            </div>

            <div class="impact-box">

                <strong>Engineering & Social Impact</strong>

                <p>${person.impact}</p>

            </div>

            <h3>Explore the Historical Record</h3>

            <a
                class="source-link"
                href="${person.source}"
                target="_blank"
                rel="noopener noreferrer"
            >
                ${person.sourceName} ↗
            </a>

        </div>
    `;

    profileModal.showModal();

    document.body.classList.add("modal-open");

    closeModal.focus();
}

// Handle profile button clicks

inventorGrid.addEventListener("click", event => {

    const button = event.target.closest(".view-profile");

    if (button) {
        lastProfileButton = button;
        openProfile(button.dataset.id);
    }
});

// Close the profile

closeModal.addEventListener("click", () => {
    profileModal.close();
});

profileModal.addEventListener("click", event => {

    if (event.target !== profileModal) return;

    const rect = profileModal.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (outside) {
        profileModal.close();
    }
});

profileModal.addEventListener("close", () => {

    document.body.classList.remove("modal-open");

    if (lastProfileButton) {
        lastProfileButton.focus();
    }
});

// Search and category events

searchInput.addEventListener("input", filterInventors);

categoryFilter.addEventListener("change", filterInventors);

// Read the exhibition hall from the URL

const params = new URLSearchParams(window.location.search);

const requestedCategory = params.get("category");

const validCategories = Array.from(
    categoryFilter.options
).map(option => option.value);

if (validCategories.includes(requestedCategory)) {
    categoryFilter.value = requestedCategory;
}

// Initialize the collection

filterInventors();
