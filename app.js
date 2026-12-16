// Service Status Dashboard - Release v1

// Sample Service Data

const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

// DOM Elements

const serviceList = document.getElementById("service-list");

const statusFilter = document.getElementById("status-filter");

const emptyMessage = document.getElementById("empty-message");

const incidentForm = document.getElementById("incident-form");

const serviceSelect = document.getElementById("service-select");

const incidentSummary = document.getElementById("incident-summary");

const serviceError = document.getElementById("service-error");

const summaryError = document.getElementById("summary-error");

const formMessage = document.getElementById("form-message");

// Display Summary Counts

function updateSummary() {

    const operational = services.filter(
        service => service.status === "Operational"
    ).length;

    const degraded = services.filter(
        service => service.status === "Degraded"
    ).length;

    const outage = services.filter(
        service => service.status === "Outage"
    ).length;

    document.getElementById("operational-count").textContent =
        operational;

    document.getElementById("degraded-count").textContent =
        degraded;

    document.getElementById("outage-count").textContent =
        outage;
}

// Display Service Table

function displayServices(filter = "all") {

    serviceList.innerHTML = "";

    const filteredServices = services.filter(service => {

        return filter === "all" ||
            service.status.toLowerCase() === filter;

    });

    if (filteredServices.length === 0) {

        emptyMessage.hidden = false;

        return;

    }

    emptyMessage.hidden = true;

    filteredServices.forEach(service => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = service.name;

        const statusCell = document.createElement("td");

        const badge = document.createElement("span");

        badge.className =
            `badge ${service.status.toLowerCase()}`;

        badge.textContent = service.status;

        statusCell.appendChild(badge);

        const updateCell = document.createElement("td");
        updateCell.textContent = service.update;

        row.appendChild(nameCell);
        row.appendChild(statusCell);
        row.appendChild(updateCell);

        serviceList.appendChild(row);

    });

}

// Filter Event

statusFilter.addEventListener("change", function () {

    displayServices(this.value);

});

// Incident Form Validation

incidentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Clear previous messages

    serviceError.textContent = "";
    summaryError.textContent = "";
    formMessage.textContent = "";
    formMessage.className = "";

    const selectedService = serviceSelect.value;

    const summary = incidentSummary.value.trim();

    let isValid = true;

    // Validate Service

    const validService = services.some(
        service => service.name === selectedService
    );

    if (!validService) {

        serviceError.textContent =
            "Please select a service.";

        isValid = false;

    }

    // Validate Incident Summary

    if (summary.length < 10 || summary.length > 120) {

        summaryError.textContent =
            "Incident summary must contain 10–120 characters.";

        isValid = false;

    }

    // Stop if validation fails

    if (!isValid) {
        return;
    }

    // Show Success Message

    formMessage.textContent =
        `Demo report accepted for ${selectedService}.`;

    formMessage.className = "success";

    // Form is handled entirely in the browser.
    // No backend request is sent.

});

// Initialize Dashboard

updateSummary();

displayServices();