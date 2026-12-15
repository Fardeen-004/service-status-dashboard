// Service Status Dashboard - Release v1.0

const services = [
    {
        name: "Employee Portal",
        description: "Employee management and attendance system",
        status: "operational"
    },
    {
        name: "Payments API",
        description: "Handles payment transactions",
        status: "operational"
    },
    {
        name: "Notification Service",
        description: "Manages email and SMS notifications",
        status: "outage"
    }
];

// Display services on dashboard
function displayServices() {
    const container = document.getElementById("serviceContainer");

    container.innerHTML = "";

    services.forEach(service => {
        const card = document.createElement("div");

        card.className = `service-card ${service.status}`;

        card.innerHTML = `
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <span class="status">
                ${service.status.toUpperCase()}
            </span>
        `;

        container.appendChild(card);
    });
}

// Initialize dashboard
displayServices();