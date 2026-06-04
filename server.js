require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const githubRoutes =
require("./routes/githubRoutes");

app.use(
    "/api/github",
    githubRoutes
);

app.get("/", (req, res) => {
    res.send(
        "GitHub Profile Analyzer API Running"
    );
});

const PORT =
process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(
        `Server Running On Port ${PORT}`
    );
});