const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
res.json({
name: "JARVIS AI",
status: "online",
message: "JARVIS backend is running."
});
});

app.get("/api/status", (req, res) => {
res.json({
system: "JARVIS AI",
backend: "online",
ai_engine: "not_connected",
store: "not_connected",
suppliers: "not_connected"
});
});

app.listen(PORT, "0.0.0.0", () => {
console.log("JARVIS AI running on port ${PORT}");
});
