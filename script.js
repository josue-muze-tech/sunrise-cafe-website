script.js// Sunrise Café - Touchstone 4 JavaScript

// 1. Save and display a customer's favorite menu item
function setupFavorites() {
    const menuItems = document.querySelectorAll(".content-card li");

    if (menuItems.length === 0) return;

    let savedFavorite = localStorage.getItem("sunriseFavorite");

    const favoriteMessage = document.createElement("p");
    favoriteMessage.id = "favorite-message";
    favoriteMessage.setAttribute("aria-live", "polite");
    document.querySelector("main").prepend(favoriteMessage);

    function updateFavoriteMessage() {
        savedFavorite = localStorage.getItem("sunriseFavorite");

        favoriteMessage.textContent = savedFavorite
            ? "Your saved favorite: " + savedFavorite
            : "You have not saved a favorite yet.";
    }

    menuItems.forEach(function(item) {
        const itemName = item.textContent.split("—")[0].trim();

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Save as Favorite";

        button.addEventListener("click", function() {
            localStorage.setItem("sunriseFavorite", itemName);
            updateFavoriteMessage();

            button.textContent = "Saved!";
        });

        item.appendChild(document.createElement("br"));
        item.appendChild(button);
    });

    updateFavoriteMessage();
}

// 2. Validate the contact form
function setupContactForm() {
    const form = document.querySelector("form");

    if (!form) return;

    form.noValidate = true;

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name");
        const email = document.querySelector("#email");
        const topic = document.querySelector("#topic");
        const message = document.querySelector("#message");

        // Clear previous error messages
        document.querySelectorAll(".form-error").forEach(function(error) {
            error.remove();
        });

        let isValid = true;

        function showError(field, text) {
            const error = document.createElement("small");
            error.className = "form-error";
            error.style.color = "#b00020";
            error.style.display = "block";
            error.textContent = text;

            field.insertAdjacentElement("afterend", error);
            isValid = false;
        }

        // Check name
        if (name.value.trim().length < 2) {
            showError(name, "Please enter your full name.");
        }

        // Check email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            showError(email, "Please enter a valid email address.");
        }

        // Check topic
        if (topic.value === "") {
            showError(topic, "Please choose a message topic.");
        }

        // Check message
        if (message.value.trim().length < 5) {
            showError(message, "Please enter a message of at least 5 characters.");
        }

        if (!isValid) return;

        const success = document.createElement("p");
        success.style.color = "green";
        success.setAttribute("role", "status");
        success.textContent =
            "Thank you, " + name.value.trim() +
            "! Your message has been checked successfully.";

        form.appendChild(success);
        form.reset();
    });
}

// 3. Run the features when the page loads
document.addEventListener("DOMContentLoaded", function() {
    setupFavorites();
    setupContactForm();
});
