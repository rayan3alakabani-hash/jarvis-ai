document.addEventListener("DOMContentLoaded", () => {

// JARVIS CENTRAL CORE
const JARVIS = {
    name: "JARVIS AI",
    version: "1.0.0",
    status: "INITIALIZING",
    backend: "https://jarvis-ai-qp12.onrender.com"
};

console.log("JARVIS CENTRAL CORE");
console.log("System:", JARVIS.name);
console.log("Version:", JARVIS.version);

// DASHBOARD STATUS
const statusElement = document.querySelector(".topbar .status");
const coreStatus = document.querySelector(".core-display span");

function updateStatus(message) {
    if (statusElement) {
        statusElement.textContent = message;
    }

    if (coreStatus) {
        coreStatus.textContent = message;
    }
}

// BACKEND CONNECTION
async function connectBackend() {
    updateStatus("● CONNECTING TO BACKEND");

    try {
        const response = await fetch(
            `${JARVIS.backend}/api/status`
        );

        if (!response.ok) {
            throw new Error("Backend request failed");
        }

        const data = await response.json();

        if (data.backend !== "online") {
            throw new Error("Backend is not online");
        }

        JARVIS.status = "ONLINE";

        updateStatus("● BACKEND ONLINE");

        console.log("Backend connected:", data);
        console.log("AI Engine:", data.ai_engine);
        console.log("Store:", data.store);
        console.log("Suppliers:", data.suppliers);

    } catch (error) {
        JARVIS.status = "OFFLINE";

        updateStatus("● BACKEND CONNECTION FAILED");

        console.error("Backend connection error:", error);
    }
}

// SIDEBAR NAVIGATION
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        links.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        console.log(
            "Selected section:",
            link.textContent.trim()
        );
    });
});

// SYSTEM INITIALIZATION
console.log("Initializing JARVIS AI...");
connectBackend();

});
