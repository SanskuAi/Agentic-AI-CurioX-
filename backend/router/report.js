// const express = require("express");
// const multer = require("multer");

// const Report = require("../models/Report");
// const { analyzeReport } = require("../agent/agent");

// require("../models/user");

// const router = express.Router();


// // IMAGE UPLOAD

// const storage = multer.diskStorage({

//     destination: (req, file, cb) => {
//         cb(null, "uploads/");
//     },

//     filename: (req, file, cb) => {

//         const name =
//             Date.now() + "-" + file.originalname;

//         cb(null, name);
//     }

// });

// const upload = multer({
//     storage: storage
// });

// router.get("/", async (req, res) => {

//     try {

//         const reports =
//             await Report.find()
//                 .populate("user")
//                 .sort({
//                     createdAt: -1
//                 });


//         res.json(reports);

//     } catch (error) {

//         console.error(error);

//         res.status(500).json({

//             message:
//                 "Failed to fetch reports"

//         });

//     }

// });



// // CREATE REPORT

// router.post(
//     "/",
//     upload.single("image"),
//     async (req, res) => {

//         try {

//             const {
//                 userId,
//                 problem,
//                 location
//             } = req.body;


//             // VALIDATION

//             if (!userId || !problem || !location) {

//                 return res.status(400).json({
//                     message:
//                         "Problem and location are required"
//                 });

//             }


//             // AI ANALYSIS

//             const aiResult =
//                 await analyzeReport(
//                     problem,
//                     location
//                 );


//             console.log("AI Result:");
//             console.log(aiResult);


//             // CHECK SIMILAR REPORTS

//             const similarReports =
//                 await Report.find({

//                     location: {
//                         $regex: location,
//                         $options: "i"
//                     },

//                     problem: {
//                         $regex:
//                             problem.split(" ")[0],
//                         $options: "i"
//                     }

//                 });


//             // TERMINAL

//             console.log("New Report:");
//             console.log(
//                 "Problem:",
//                 problem
//             );

//             console.log(
//                 "Location:",
//                 location
//             );

//             console.log(
//                 "Similar Reports:",
//                 similarReports.length
//             );


//             // PRIORITY

//             let priority =
//                 aiResult.priority;


//             if (similarReports.length >= 2) {

//                 priority = "High";

//             }


//             console.log(
//                 "Final Priority:",
//                 priority
//             );


//             // SAVE REPORT

//             const report =
//                 await Report.create({

//                     user: userId,

//                     problem: problem,

//                     location: location,

//                     image: req.file
//                         ? req.file.filename
//                         : "",

//                     category:
//                         aiResult.category,

//                     priority:
//                         priority,

//                     department:
//                         aiResult.department,

//                     status:
//                         "Assigned"

//                 });


//             console.log(
//                 "Report saved:",
//                 report._id
//             );

//             const Task = require("../models/task");

// const task = await Task.create({
//     report: report._id,
//     department: report.department,
//     status: "Assigned",
// });


//             // RESPONSE

//             res.status(201).json({

//                 message:
//                     "AI analysis complete",

//                 report: report,

//                 ai: {

//                     category:
//                         aiResult.category,

//                     priority:
//                         priority,

//                     department:
//                         aiResult.department,

//                     similarReports:
//                         similarReports.length,

//                     reason:
//                         similarReports.length >= 2
//                             ? "Multiple reports found at this location."
//                             : aiResult.reason

//                 }

//             });

//         } catch (error) {

//             console.error(
//                 "AI Report Error:",
//                 error
//             );

//             res.status(500).json({

//                 message:
//                     "AI analysis failed"

//             });

//         }

//     }
// );


// module.exports = router;


// ***** 2ND STEPO
// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");

// const Report = require("../models/Report");
// const Task = require("../models/task");

// const { analyzeReport } = require("../agent/agent");

// require("../models/user");

// const router = express.Router();

// // ==================== IMAGE UPLOAD ====================

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, "uploads/");
//     },

//     filename: (req, file, cb) => {
//         const name =
//             Date.now() + "-" + file.originalname;

//         cb(null, name);
//     }
// });

// const upload = multer({
//     storage: storage
// });

// // ==================== GET ALL REPORTS ====================

// router.get("/", async (req, res) => {
//     try {
//         const reports = await Report.find()
//             .populate("user")
//             .sort({
//                 createdAt: -1
//             });

//         res.json(reports);

//     } catch (error) {

//         console.error(
//             "GET REPORTS ERROR:",
//             error
//         );

//         res.status(500).json({
//             message: "Failed to fetch reports"
//         });
//     }
// });

// // ==================== CREATE REPORT ====================

// router.post(
//     "/",
//     upload.single("image"),
//     async (req, res) => {

//         try {

//             const {
//                 userId,
//                 problem,
//                 location
//             } = req.body;

//             // ==================== VALIDATION ====================

//             if (!userId || !problem || !location) {

//                 return res.status(400).json({
//                     message:
//                         "User, problem and location are required"
//                 });
//             }

//             // ==================== CHECK USER ID ====================

//             if (!mongoose.Types.ObjectId.isValid(userId)) {

//                 return res.status(400).json({
//                     message: "Invalid user ID"
//                 });
//             }

//             console.log("Sending report to Gemini...");
//             console.log("User ID:", userId);
//             console.log("Problem:", problem);
//             console.log("Location:", location);

//             // ==================== AI ANALYSIS ====================

//             const aiResult =
//                 await analyzeReport(
//                     problem,
//                     location
//                 );

//             console.log("AI Result:");
//             console.log(aiResult);

//             // ==================== SIMILAR REPORTS ====================

//             const similarReports =
//                 await Report.find({
//                     location: {
//                         $regex: location,
//                         $options: "i"
//                     },

//                     problem: {
//                         $regex: problem.split(" ")[0],
//                         $options: "i"
//                     }
//                 });

//             console.log("New Report:");
//             console.log(
//                 "Problem:",
//                 problem
//             );

//             console.log(
//                 "Location:",
//                 location
//             );

//             console.log(
//                 "Similar Reports:",
//                 similarReports.length
//             );

//             // ==================== PRIORITY ====================

//             let priority =
//                 aiResult.priority;

//             if (similarReports.length >= 2) {
//                 priority = "High";
//             }

//             console.log(
//                 "Final Priority:",
//                 priority
//             );

//             // ==================== SAVE REPORT ====================

//             const report =
//                 await Report.create({

//                     user: new mongoose.Types.ObjectId(userId),

//                     problem: problem,

//                     location: location,

//                     image: req.file
//                         ? req.file.filename
//                         : "",

//                     category:
//                         aiResult.category,

//                     priority:
//                         priority,

//                     department:
//                         aiResult.department,

//                     status:
//                         "Assigned"
//                 });

//             console.log(
//                 "Report saved:",
//                 report._id
//             );

//             // ==================== CREATE TASK ====================

//             const task =
//                 await Task.create({

//                     report: report._id,

//                     department:
//                         report.department,

//                     status:
//                         "Assigned"
//                 });

//             console.log(
//                 "Task created:",
//                 task._id
//             );

//             // ==================== RESPONSE ====================

//             res.status(201).json({

//                 message:
//                     "AI analysis complete",

//                 report: report,

//                 task: task,

//                 ai: {

//                     category:
//                         aiResult.category,

//                     priority:
//                         priority,

//                     department:
//                         aiResult.department,

//                     similarReports:
//                         similarReports.length,

//                     reason:
//                         similarReports.length >= 2
//                             ? "Multiple reports found at this location."
//                             : aiResult.reason
//                 }
//             });

//         } catch (error) {

//             console.error(
//                 "AI Report Error:",
//                 error
//             );

//             res.status(500).json({

//                 message:
//                     "AI analysis failed",

//                 error:
//                     error.message
//             });
//         }
//     }
// );

// module.exports = router;






// **********  3RD STEPS

// const express = require("express");
// const multer = require("multer");
// const mongoose = require("mongoose");

// const Report = require("../models/reportt");
// const Task = require("../models/task");
// const { analyzeReport } = require("../agent/agent");

// require("../models/user");

// const router = express.Router();
// const fs = require("fs");
// const path = require("path");

// // ==================== IMAGE UPLOAD ====================

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, "uploads/");
//     },

//     filename: (req, file, cb) => {
//         const name = Date.now() + "-" + file.originalname;
//         cb(null, name);
//     }
// });

// const upload = multer({
//     storage: storage
// });


// // ==================== GET ALL REPORTS ====================

// router.get("/", async (req, res) => {
//     try {

//         const reports = await Report.find()
//             .populate("user")
//             .sort({
//                 createdAt: -1
//             });

//         res.json(reports);

//     } catch (error) {

//         console.error(
//             "GET REPORTS ERROR:",
//             error
//         );

//         res.status(500).json({
//             message: "Failed to fetch reports"
//         });
//     }
// });


// // ==================== CREATE REPORT ====================

// router.post(
//     "/",
//     upload.single("image"),

//     async (req, res) => {

//         try {

//             const {
//                 userId,
//                 problem,
//                 location
//             } = req.body;


//             // ==================== VALIDATION ====================

//             if (!userId || !problem || !location) {

//                 return res.status(400).json({
//                     message:
//                         "User, problem and location are required"
//                 });
//             }


//             // ==================== CHECK USER ID ====================

//             if (!mongoose.Types.ObjectId.isValid(userId)) {

//                 return res.status(400).json({
//                     message: "Invalid user ID"
//                 });
//             }


//             console.log("=================================");
//             console.log("NEW INFRASTRUCTURE REPORT");
//             console.log("=================================");

//             console.log("User ID:", userId);
//             console.log("Problem:", problem);
//             console.log("Location:", location);


//             // ==================== AI ANALYSIS ====================

//             console.log("Sending report to Gemini...");

//             const aiResult = await analyzeReport(
//                 problem,
//                 location
//             );

//             console.log("AI Result:");
//             console.log(aiResult);


//             // ==================== SIMILAR REPORTS ====================

//             const similarReports = await Report.find({
//                 location: {
//                     $regex: location,
//                     $options: "i"
//                 },

//                 problem: {
//                     $regex: problem.split(" ")[0],
//                     $options: "i"
//                 }
//             });

//             console.log(
//                 "Similar Reports:",
//                 similarReports.length
//             );


//             // ==================== PRIORITY ====================

//             let priority = aiResult.priority;

//             /*
//                 If another similar complaint already exists,
//                 increase the priority to High.
//             */

//             if (similarReports.length >= 1) {
//                 priority = "High";
//             }

//             console.log(
//                 "AI Priority:",
//                 aiResult.priority
//             );

//             console.log(
//                 "Final Priority:",
//                 priority
//             );


//             // ==================== SAVE REPORT ====================

//             const report = await Report.create({

//                 user: new mongoose.Types.ObjectId(userId),

//                 problem: problem,

//                 location: location,

//                 image: req.file
//                     ? req.file.filename
//                     : "",


//                 // AI classification
//                 category: aiResult.category,

//                 severity: aiResult.severity,

//                 priority: priority,

//                 department: aiResult.department,


//                 // AI explanation
//                 aiSummary: aiResult.summary,

//                 resolutionRecommendation:
//                     aiResult.recommendation,

//                 aiReason: aiResult.reason,


//                 // Related complaints
//                 relatedComplaintCount:
//                     similarReports.length + 1,


//                 // Initial workflow status
//                 status: "Assigned"
//             });


//             console.log(
//                 "Report saved:",
//                 report._id
//             );


//             // ==================== CREATE TASK ====================

//             const task = await Task.create({

//                 report: report._id,

//                 department:
//                     report.department,

//                 status: "Assigned"
//             });


//             console.log(
//                 "Task created:",
//                 task._id
//             );


//             // ==================== RESPONSE ====================

//             res.status(201).json({

//                 message:
//                     "AI analysis complete",

//                 report: report,

//                 task: task,

//                 ai: {

//                     category:
//                         aiResult.category,

//                     severity:
//                         aiResult.severity,

//                     priority:
//                         priority,

//                     department:
//                         aiResult.department,

//                     summary:
//                         aiResult.summary,

//                     recommendation:
//                         aiResult.recommendation,

//                     reason:
//                         similarReports.length >= 1
//                             ? "A similar complaint already exists at this location, so the priority was increased to High."
//                             : aiResult.reason,

//                     similarReports:
//                         similarReports.length,

//                     relatedComplaintCount:
//                         similarReports.length + 1
//                 }
//             });

//         } catch (error) {

//             console.error(
//                 "AI REPORT ERROR:",
//                 error
//             );

//             res.status(500).json({

//                 message:
//                     "AI analysis failed",

//                 error:
//                     error.message
//             });
//         }
//     }
// );


// module.exports = router;






const express = require("express");
const multer = require("multer");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const Report = require("../models/reportt");
const Task = require("../models/task");
const User = require("../models/user");
const { analyzeReport } = require("../agent/agent");

const router = express.Router();

// ==========================================
// IMAGE UPLOAD CONFIGURATION
// ==========================================

// Create uploads folder automatically if it doesn't exist
const uploadDir = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const safeName = file.originalname.replace(
            /[^a-zA-Z0-9._-]/g,
            "_"
        );

        cb(null, `${Date.now()}-${safeName}`);
    }
});

const upload = multer({
    storage,

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (allowedTypes.includes(file.mimetype)) {
            return cb(null, true);
        }

        cb(new Error("Only JPG, PNG and WEBP images are allowed."));
    }
});

// ==========================================
// REGEX HELPER
// ==========================================

function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ==========================================
// GET ALL REPORTS
// ==========================================

router.get("/", async (req, res) => {
    try {
        const reports = await Report.find()
            .populate("user", "name email role")
            .sort({ createdAt: -1 });

        return res.status(200).json(reports);

    } catch (error) {
        console.error("GET REPORTS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch reports",
            error: error.message
        });
    }
});

// ==========================================
// CREATE NEW REPORT
// ==========================================

router.post(
    "/",
    upload.single("image"),

    async (req, res) => {
        try {
            const {
                userId,
                problem,
                location
            } = req.body;

            // ----------------------------------
            // VALIDATION
            // ----------------------------------

            if (
                !userId ||
                !problem?.trim() ||
                !location?.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "User, problem and location are required."
                });
            }

            if (!mongoose.Types.ObjectId.isValid(userId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid user ID."
                });
            }

            // ----------------------------------
            // CHECK USER EXISTS
            // ----------------------------------

            const existingUser = await User.findById(userId);

            if (!existingUser) {
                return res.status(404).json({
                    success: false,
                    message: "User not found. Please login again."
                });
            }

            console.log("=================================");
            console.log("NEW INFRASTRUCTURE REPORT");
            console.log("=================================");

            console.log("User ID:", userId);
            console.log("Problem:", problem);
            console.log("Location:", location);
            console.log("Image uploaded:", Boolean(req.file));

            // ----------------------------------
            // GEMINI AI ANALYSIS
            // ----------------------------------

            console.log("Sending report to Gemini...");

            const aiResult = await analyzeReport(
                problem.trim(),
                location.trim()
            );

            if (
                !aiResult ||
                !aiResult.category ||
                !aiResult.severity ||
                !aiResult.priority ||
                !aiResult.department ||
                !aiResult.summary ||
                !aiResult.recommendation ||
                !aiResult.reason
            ) {
                throw new Error("Gemini returned incomplete analysis.");
            }

            console.log("AI ANALYSIS SUCCESSFUL:");
            console.log(aiResult);

            // ----------------------------------
            // FIND SIMILAR REPORTS
            // ----------------------------------

            const firstWord = problem.trim().split(/\s+/)[0];

            const similarReports = await Report.find({
                location: {
                    $regex: escapeRegex(location.trim()),
                    $options: "i"
                },

                problem: {
                    $regex: escapeRegex(firstWord),
                    $options: "i"
                }
            });

            console.log(
                "Similar Reports:",
                similarReports.length
            );

            // ----------------------------------
            // PRIORITY CALCULATION
            // ----------------------------------

            let priority = aiResult.priority;

            if (similarReports.length >= 1) {
                priority = "High";
            }

            // ----------------------------------
            // SAVE REPORT
            // ----------------------------------

            const report = await Report.create({
                user: existingUser._id,

                problem: problem.trim(),
                location: location.trim(),

                image: req.file
                    ? req.file.filename
                    : "",

                category: aiResult.category,
                severity: aiResult.severity,
                priority,

                department: aiResult.department,

                aiSummary: aiResult.summary,
                resolutionRecommendation: aiResult.recommendation,
                aiReason: aiResult.reason,

                relatedComplaintCount:
                    similarReports.length + 1,

                status: "Assigned"
            });

            console.log("REPORT SAVED:", report._id);

            // ----------------------------------
            // CREATE DEPARTMENT TASK
            // ----------------------------------

            const task = await Task.create({
                report: report._id,

                department: report.department,

                status: "Assigned"
            });

            console.log("TASK CREATED:", task._id);

            // ----------------------------------
            // SUCCESS RESPONSE
            // ----------------------------------

            return res.status(201).json({
                success: true,

                message: "AI analysis complete",

                report,
                task,

                ai: {
                    category: aiResult.category,
                    severity: aiResult.severity,
                    priority,
                    department: aiResult.department,

                    summary: aiResult.summary,

                    recommendation: aiResult.recommendation,

                    reason: similarReports.length >= 1
                        ? "A similar complaint already exists at this location, so the priority was increased to High."
                        : aiResult.reason,

                    similarReports: similarReports.length,

                    relatedComplaintCount:
                        similarReports.length + 1
                }
            });

        } catch (error) {
            console.error("=================================");
            console.error("REPORT CREATION ERROR");
            console.error("=================================");

            console.error("MESSAGE:", error.message);
            console.error("STACK:", error.stack);

            return res.status(500).json({
                success: false,
                message: "Report creation failed",
                error: error.message
            });
        }
    }
);

// ==========================================
// MULTER ERROR HANDLER
// ==========================================

router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message: "Image upload error",
            error: error.message
        });
    }

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    next();
});

module.exports = router;
