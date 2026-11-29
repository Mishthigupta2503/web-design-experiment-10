const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(__dirname));

// Sample announcements
let announcements = [
    {
        id: 1,
        title: "Technical Fest",
        message: "Registrations are now open!"
    },
    {
        id: 2,
        title: "Library Notice",
        message: "New library timings are available."
    }
];

// Home route
app.get("/", (req, res) => {
    res.send("Campus Connect Dynamic Website is running!");
});

// Get all announcements
app.get("/announcements", (req, res) => {
    res.json(announcements);
});

// Add a new announcement
app.post("/announcements", (req, res) => {
    const newAnnouncement = {
        id: Date.now(),
        title: req.body.title,
        message: req.body.message
    };

    announcements.push(newAnnouncement);

    res.status(201).json(newAnnouncement);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});