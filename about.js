const API_URL = "http://localhost:8080/api/feedback";

const stars = document.querySelectorAll(".star-rating span");
const ratingInput = document.getElementById("feedbackRating");
const feedbackForm = document.getElementById("feedbackForm");
const feedbackMessage = document.getElementById("feedbackMessage");

let selectedRating = 0;

// Make stars clickable
stars.forEach(star => {
    star.addEventListener("click", () => {
        selectedRating = Number(star.dataset.rating);
        ratingInput.value = selectedRating;

        stars.forEach(item => {
            item.classList.toggle(
                "active",
                Number(item.dataset.rating) <= selectedRating
            );
        });
    });
});

// Submit customer feedback
feedbackForm.addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("feedbackName").value.trim();
    const comment = document.getElementById("feedbackComment").value.trim();

    if (selectedRating === 0) {
        feedbackMessage.textContent = "Please select a star rating.";
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                rating: selectedRating,
                comment: comment
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Submission failed.");
        }

        feedbackMessage.textContent =
            "Thank you! Your feedback will appear after approval.";

        feedbackForm.reset();
        selectedRating = 0;
        ratingInput.value = "";

        stars.forEach(star => star.classList.remove("active"));

    } catch (error) {
        feedbackMessage.textContent =
            "Unable to submit feedback. Please try again.";
        console.error(error);
    }
});

// Load approved customer reviews
async function loadReviews() {
    const reviewsList = document.getElementById("reviewsList");
    const summary = document.getElementById("feedbackSummary");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load reviews.");
        }

        const reviews = await response.json();

        summary.textContent = reviews.length
            ? `Average Rating: ${(reviews.reduce((sum, review) =>
                sum + review.rating, 0) / reviews.length).toFixed(1)} / 5 | ${reviews.length} Reviews`
            : "No approved reviews yet.";

        reviewsList.replaceChildren();

        if (reviews.length === 0) {
            reviewsList.textContent = "Be the first to share your experience!";
            return;
        }

        reviews.forEach(review => {
            const card = document.createElement("div");
            card.className = "review-card";

            const name = document.createElement("h3");
            name.textContent = review.name;

            const rating = document.createElement("p");
            rating.className = "review-stars";
            rating.textContent = "★".repeat(review.rating) +
                "☆".repeat(5 - review.rating);

            const comment = document.createElement("p");
            comment.textContent = review.comment;

            card.append(name, rating, comment);
            reviewsList.appendChild(card);
        });

    } catch (error) {
        reviewsList.textContent = "Unable to load reviews right now.";
        console.error(error);
    }
}

loadReviews();