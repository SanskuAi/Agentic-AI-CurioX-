// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");
// const path = require("path");


// const connectDB = require("./db");

// const authRoutes = require("./router/auth");
// const reportRoutes = require("./router/report");
// const taskRoutes = require("./router/task");

// const PORT = 5000;

// const app = express();

// // app.use(cors({
// //     origin: "https://agentic-ai-curiox-frontend.vercel.app"
// // }));

// // app.use(express.json());

// // DATABASE

// connectDB();



// // MIDDLEWARE


// // app.use(cors());
// // app.use(cors({
// //     origin: [
// //         "http://127.0.0.1:5500",
// //         "http://localhost:5500"
// //     ]
// // }));
// // app.use(express.json());


// // const cors = require("cors");

// app.use(cors({
//   origin: "https://agentic-ai-curiox-frontend.vercel.app",
//   methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"]
// }));
// app.use(express.json());

// // ROUTES

// app.use("/api/auth", authRoutes);

// app.use("/api/reports", reportRoutes);

// app.use("/api/tasks", taskRoutes);


// // HOME

// app.get("/", (req, res) => {

//     res.json({
//         message: "Agentic ai backend run"
//     });

// });


// // UPLOADS

// app.use(
//     "/uploads",
//     express.static(
//         path.join(__dirname, "uploads")
//     )
// );

// // HEALTH CHECK route
// app.get("/health", (req, res) => {
//     res.status(200).json({
//       success: true,
//       message: "CurioX API is running"
//     });
//   });


// // SERVER

// app.listen(PORT, () => {

//     console.log(
//         `server run port-${PORT}`
//     );

// });




require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./db");

const authRoutes = require("./router/auth");
const reportRoutes = require("./router/report");
const taskRoutes = require("./router/task");

const app = express();

// PORT: Render supplies this automatically
const PORT = process.env.PORT || 5000;

// CORS CONFIGURATION
// const allowedOrigins = [
//     "https://agentic-ai-curiox-frontend.vercel.app",
//     "https://agentic-ai-curiox-frontend-1t19.vercel.app",
//     "https://agentic-ai-curiox-frontend-ga9qbgts5-cuiro-x.vercel.app"
// ];

const allowedOrigins = [
    "https://agentic-ai-curio-x-8f2968.vercel.app",

    "https://agentic-ai-curiox-frontend.vercel.app",
    "https://agentic-ai-curiox-frontend-1t19.vercel.app",
    "https://agentic-ai-curiox-frontend-ga9qbgts5-cuiro-x.vercel.app"
];


const corsOptions = {
    origin: (origin, callback) => {
        // Allow requests without an Origin header (health checks, curl)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        // Allow this project's Vercel preview deployments
        if (
            /^https:\/\/agentic-ai-curiox-frontend-[a-z0-9-]+\.vercel\.app$/.test(origin)
        ) {
            return callback(null, true);
        }

        console.log("Blocked CORS origin:", origin);
        return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

// MIDDLEWARE
app.use(cors(corsOptions));
app.use(express.json());

// HEALTH CHECK
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Agentic AI backend is running"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CurioX API is running"
    });
});

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/tasks", taskRoutes);

// UPLOADS
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// START SERVER AFTER DATABASE CONNECTION
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Database connection initialized");
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

startServer();
