document.addEventListener("DOMContentLoaded", () => {
    const status = document.querySelector(".status");

    if (status) {
        status.textContent = "SYSTEM ONLINE";
    }

    console.log("JARVIS AI initialized successfully.");
});
