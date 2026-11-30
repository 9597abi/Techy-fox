
const API_URL = "http://localhost:8080/api/contact";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const contactData = {
        name: document.getElementById("name").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Your message has been sent successfully!");
            contactForm.reset();
        } else {
            alert(result.message || "Unable to send your message.");
        }

    } catch (error) {
        console.error("Contact form error:", error);
        alert("Unable to connect to the server. Please try again.");
    }
});
