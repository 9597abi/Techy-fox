const services = {
    pan: {
        title: "PAN Card Apply",
        description: "Apply for a new PAN Card or Correction.",
        details: [
            "Aadhaar Card",
            "Passport Size Photo",
            "Mobile Number",
            "Email ID"
        ]
    },

    voter: {
        title: "Voter ID Apply",
        description: "Apply for a New Voter ID or Correction.",
        details: [
            "Aadhaar Card",
            "Passport Size Photo",
            "Mobile Number"
        ]
    },

    income: {
        title: "Income Certificate",
        description: "Apply for New Income Certificate.",
        details: [
            "Aadhaar Card",
            "Ration Card",
            "Income Details"
        ]
    },

    community: {
        title: "Community Certificate",
        description: "Apply for Community Certificate.",
        details: [
            "Aadhaar Card",
            "Family Card",
            "Community Proof"
        ]
    },

    birth: {
        title: "Birth Certificate",
        description: "Apply for Birth Certificate.",
        details: [
            "Hospital Record",
            "Parent Aadhaar",
            "Mobile Number"
        ]
    },
passport: {
    title: "Passport Apply",
    description: "Apply for a new Passport or Renewal.",
    details: [
        "Aadhaar Card",
        "Address Proof",
        "Date of Birth Proof",
        "Passport Size Photo",
        "Mobile Number",
        "Email ID"
    ]
},

licence: {
    title: "Driving Licence Apply",
    description: "Apply for a Driving Licence.",
    details: [
        "Aadhaar Card",
        "Learner Licence (if applicable)",
        "Date of Birth Proof",
        "Mobile Number",
        "Email ID"
    ]
},

employment: {
    title: "Employment Registration",
    description: "Apply for Employment Registration.",
    details: [
        "Aadhaar Card",
        "Educational Certificates",
        "Community Certificate (if applicable)",
        "Mobile Number"
    ]
},
nativity: {
        title: "Nativity Certificate",
        description: "Apply for Nativity Certificate.",
        details: [
            "Aadhaar number",
            "Photo",
            "Old nativity Certificate"
        ]
    }
};

const API_URL = "http://localhost:8080/api/service-requests";

const params = new URLSearchParams(window.location.search);
const service = params.get("service") || "pan";
const data = services[service];

if (data) {
    document.getElementById("servicetitle").textContent = data.title;
    document.getElementById("servicedescription").textContent =
        data.description;

    const list = document.getElementById("servicelist");
    list.replaceChildren();

    data.details.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
} else {
    document.getElementById("servicetitle").textContent =
        "Service not found";

    document.getElementById("servicedescription").textContent =
        "Please select a valid service.";
}

const requestForm = document.getElementById("requestForm");

requestForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    if (!data) {
        alert("Please select a valid service.");
        return;
    }

    const request = {
        customerName: document.getElementById("customerName").value.trim(),
        mobileNumber: document.getElementById("mobileNumber").value.trim(),
        email: document.getElementById("email").value.trim(),
        additionalInfo: document.getElementById("additionalInfo").value.trim(),
        serviceCode: service
    };

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Request submission failed.");
            return;
        }

        alert(
            "Request submitted successfully!\n" +
            "Request ID: " + result.requestId +
            "\nStatus: " + result.status
        );

        requestForm.reset();

    } catch (error) {

        console.error("Backend connection error:", error);

        alert("Unable to connect to TechyFox server. Please try again.");

    }

});