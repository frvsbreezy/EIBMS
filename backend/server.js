const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(userRoutes);

app.get("/", (req, res) => {
    res.send("EIBMS Backend Server is running!");
});

app.get("/database-test", (req, res) => {
    db.query("SELECT 1", (err, result) => {
        if (err) {
            console.log(err);

            res.status(500).send("Database connection failed");
            return;
        }

        res.send("Database connection successful!");
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});