document.addEventListener("DOMContentLoaded", () => {

    // JARVIS SYSTEM
    const JARVIS = {
        name: "JARVIS AI",
        version: "1.0.0",
        status: "ONLINE",
        initialized: true
    };

    console.log("JARVIS CENTRAL CORE");
    console.log("System:", JARVIS.name);
    console.log("Version:", JARVIS.version);
    console.log("Status:", JARVIS.status);

    // SYSTEM STATUS
    const status = document.querySelector(".topbar .status");

    if (status) {
        status.textContent = "● SYSTEM ONLINE";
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

            console.log("Selected section:", link.textContent.trim());
        });
    });

    // CORE INITIALIZATION
    const coreStatus = document.querySelector(
        ".core-display span"
    );

    if (coreStatus) {
        coreStatus.textContent = "CENTRAL CORE INITIALIZED";
    }

    // SYSTEM INITIALIZATION MESSAGE
    console.log("All dashboard components initialized.");
    console.log("Awaiting AI integration.");

});
