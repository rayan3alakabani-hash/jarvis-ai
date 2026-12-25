const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
origin: "https://rayan3alakabani-hash.github.io"
}));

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
