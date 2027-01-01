require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");


const connectDB = require("./db");

const authRoutes = require("./router/auth");
const reportRoutes = require("./router/report");
const taskRoutes = require("./router/task");

const PORT = 5000;

const app = express();

// app.use(cors({
//     origin: "https://agentic-ai-curiox-frontend.vercel.app"
// }));

// app.use(express.json());

// DATABASE

connectDB();



// MIDDLEWARE


// app.use(cors());
// app.use(cors({
//     origin: [
//         "http://127.0.0.1:5500",
//         "http://localhost:5500"
//     ]
// }));
// app.use(express.json());


// const cors = require("cors");

app.use(cors({
  origin: "https://agentic-ai-curiox-frontend.vercel.app",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

// ROUTES

app.use("/api/auth", authRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/tasks", taskRoutes);


// HOME

app.get("/", (req, res) => {

    res.json({
        message: "Agentic ai backend run"
    });

});


// UPLOADS

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);

// HEALTH CHECK route
app.get("/health", (req, res) => {
    res.status(200).json({
      success: true,
      message: "CurioX API is running"
    });
  });


// SERVER

app.listen(PORT, () => {

    console.log(
        `server run port-${PORT}`
    );

});