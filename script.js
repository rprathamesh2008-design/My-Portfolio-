// Welcome message


// Find the theme button

const themeButton = document.querySelector(
    "#themeToggle"
);

// Listen for button clicks

themeButton.addEventListener("click", function() {

    // Change the website theme

    document.body.classList.toggle("light-mode");

    // Update button text

    if (document.body.classList.contains("light-mode")) {

        themeButton.textContent = "🌙 Dark Mode";

    } else {

        themeButton.textContent = "☀️ Light Mode";

    }

});

// Select the Explore More link

const exploreButton = document.querySelector(
    '#home a'
);

// Add a click event

exploreButton.addEventListener('click', function() {

    alert("Welcome! Thanks for visiting my website.");

});


// CONTACT FORM

const contactForm = document.querySelector("#contactForm");

const successMessage = document.querySelector("#successMessage");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    successMessage.textContent = "Sending your message...";

    const formData = new FormData(contactForm);

    try {

        const response = await fetch(
            "https://formspree.io/f/xkjbypba",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (response.ok) {

            successMessage.textContent =
                "Thank you! Your message has been sent successfully.";

            contactForm.reset();

        } else {

            successMessage.textContent =
                "Something went wrong. Please try again.";

        }

    } catch (error) {

        successMessage.textContent =
            "Unable to send your message. Please check your internet connection.";

    }

});


