# CurioX – Smart Infrastructure Grievance Management and Evidence-Based Resolution System

> **Tagline:** Close the Loop: Make "Resolved" Something a Grievance System Must Prove.

## 1. Project Overview

### Introduction

CurioX is a smart infrastructure grievance management platform designed to make public complaint handling more transparent, efficient and accountable.

It helps citizens report infrastructure problems and enables administrators and government departments to analyse, assign, track and manage complaints through a structured workflow.

The platform uses Google Gemini to analyse complaint details, suggest the appropriate category and department, and assess resolution evidence by comparing before-and-after images.

The main goal of CurioX is to ensure that resolving a complaint means more than simply changing its status. The resolution should be supported by evidence and followed by proper verification.

### Problem Statement

Traditional grievance management systems often face challenges such as:

- Delays in complaint resolution.
- Incorrect department assignment.
- Lack of complaint progress updates.
- Difficulty tracking department responsibilities.
- Complaints marked as resolved without sufficient supporting evidence.
- Limited transparency and accountability.

### Proposed Solution

CurioX provides a centralised platform where citizens can report infrastructure problems, complaints can be analysed and assigned to the appropriate departments, and officials can submit evidence after completing the work.

Its smart analysis and before-and-after evidence assessment help improve complaint management and make the resolution process more accountable.

---

## 2. Key Features

### Current Prototype Capabilities

**1. Smart Complaint Registration**
- Submit infrastructure complaints.
- Enter problem descriptions and location details.
- Upload supporting photographs.

**2. Intelligent Complaint Analysis**
- Uses Google Gemini API to analyse complaint descriptions.
- Identifies complaint categories.
- Suggests severity and priority.
- Recommends the appropriate department.
- Generates a complaint summary and resolution recommendation.

**3. Department Identification and Task Creation**
- Identifies the suggested department.
- Creates a task linked to the submitted complaint.
- Maintains the relationship between reports and tasks.

**4. Complaint and Task Management**
- View submitted complaints.
- Retrieve task details.
- Track available complaint and task statuses.

**5. Evidence-Based Resolution Assessment**
- Department officials submit an after-resolution photograph.
- The system compares the original and after-resolution images using Gemini.
- Returns an assessment such as "Likely Resolved" or "Needs Reinspection".

**6. Role-Based Access**
- Supports different user roles, including citizens, administrators and department users.
- Provides role-based login and dashboard experiences.

### Planned Enhancements

- Citizen-controlled resolution acceptance and reinspection.
- Automated SLA deadline monitoring and escalation.
- Detailed audit history for every important action.
- Privacy-protected public analytics dashboard.
- Advanced department performance reports.

*These enhancements are planned or subject to further end-to-end implementation verification; they should not be treated as completed features.*

---

## 3. Project Workflow

CurioX follows a closed-loop grievance management workflow:

`Report → Analyse → Assign → Track → Escalate → Resolve → Verify → Audit`

### Workflow Explanation

| Stage | Description |
|---|---|
| 1. Report | Citizen submits an infrastructure complaint with details, location and photograph. |
| 2. Analyse | Gemini analyses the complaint and suggests category, severity, priority and department. |
| 3. Assign | A linked task is created for the identified department. |
| 4. Track | Complaint and task progress can be monitored through the platform. |
| 5. Escalate | Delayed complaints are intended to be highlighted through SLA-based escalation. |
| 6. Resolve | Department submits completion details and after-resolution evidence. |
| 7. Verify | Gemini assesses before-and-after evidence; citizen verification is a planned extension. |
| 8. Audit | Complaint and task history can support accountability; a complete audit-event system is a planned enhancement. |

---

## 4. Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose ODM

### Smart Analysis and AI Integration
- Google Gemini API
- Google GenAI SDK (`@google/genai`)

### Authentication and Security
- JSON Web Token (JWT)
- bcrypt password hashing
- Role-based access

### File Uploads
- Multer

### Development Tools
- Visual Studio Code
- Google Antigravity
- Git
- GitHub

### Deployment Platforms
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Cloud Database

---

## 5. System Architecture

CurioX follows a client-server architecture based on the MERN ecosystem's backend technologies and a lightweight HTML, CSS and JavaScript frontend.

### Architecture Diagram

```mermaid
flowchart TD
    A["Citizens / Admin / Department Officials"]
    B["Frontend - HTML, CSS, JavaScript"]
    C["Vercel Hosting"]
    D["Backend - Node.js + Express.js"]
    E["Authentication - JWT + bcrypt"]
    F["Report and Task Management"]
    G["Gemini API"]
    H["Mongoose ODM"]
    I[("MongoDB Atlas")]
    J["Multer File Uploads"]
    K[("Backend Uploads Folder")]

    A --> B
    B --> C
    C -->|"HTTP API Requests"| D
    D --> E
    D --> F
    F --> G
    F --> H
    H --> I
    F --> J
    J --> K
```

### Architecture Explanation

**Frontend Layer:** Provides interfaces for citizens, administrators and department users.

**Backend Layer:** Handles API requests, authentication, complaint registration, task management and application logic.

**AI Integration:** Google Gemini analyses complaint descriptions and assesses before-and-after resolution images.

**Database Layer:** MongoDB Atlas stores user, complaint and task information.

**File Upload Layer:** Multer handles complaint and resolution image uploads using the backend uploads directory.

**Deployment Layer:** Vercel hosts the frontend, while Render hosts the backend API.

**Note:** The current image-upload implementation uses local disk storage. Persistent cloud storage is a planned improvement because files on Render's temporary filesystem may not survive redeployments.

---

## 6. Project Screenshots

Screenshots of the working prototype can be added here.

Create the following folder in the repository:

`docs/screenshots/`

Recommended screenshots:

1. Citizen Dashboard
2. Admin Dashboard
3. Department Dashboard
4. Complaint Submission Form
5. Smart Complaint Analysis Result
6. Task Management
7. Before-and-After Resolution Evidence
8. Resolution Assessment Result
9. Analytics Dashboard (if implemented)

Example Markdown for adding screenshots:

```markdown
![Citizen Dashboard](docs/screenshots/citizen-dashboard.png)

![Admin Dashboard](docs/screenshots/admin-dashboard.png)

![Department Dashboard](docs/screenshots/department-dashboard.png)

![Complaint Submission](docs/screenshots/complaint-submission.png)

![Resolution Evidence](docs/screenshots/resolution-evidence.png)
```

Add the actual screenshot files before enabling these image references.

---

## 7. Installation and Setup

Follow these steps to run CurioX locally.

### Prerequisites

Install the following:

- Node.js and npm
- Git
- MongoDB Atlas account
- Google Gemini API key

### Step 1: Clone the Repository

```bash
git clone https://github.com/SanskuAi/Agentic-AI-CurioX-.git
```

Navigate into the project:

```bash
cd Agentic-AI-CurioX-
```

### Step 2: Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables.

Start the backend development server:

```bash
npm run dev
```

The backend runs locally at:

`http://localhost:5000`

### Step 3: Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm start
```

The frontend is served at:

`http://127.0.0.1:5500`

Make sure the frontend JavaScript API configuration points to your local backend URL when running locally.

---

## 8. Environment Variables

Create a `.env` file inside the `backend` folder.

Required configuration:

```env
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_secure_jwt_secret

GEMINI_API_KEY=your_google_gemini_api_key
```

### Environment Variable Explanation

| Variable | Purpose |
|---|---|
| PORT | Backend server port. |
| MONGO_URI | MongoDB Atlas connection string. |
| JWT_SECRET | Secret used for signing authentication tokens. |
| GEMINI_API_KEY | API key used for Google Gemini integration. |

**Important:**
- Never upload your `.env` file to GitHub.
- Never share your API keys or database passwords.
- Configure production secrets in Render's environment settings.
- Keep the `.env.example` file limited to placeholder values.

---

## 9. Live Deployment

CurioX is deployed using cloud hosting platforms.

### Live Project

**Frontend – Vercel**

https://agentic-ai-curio-x-8f2968.vercel.app

**Backend – Render**

https://agentic-ai-backend-ynr9.onrender.com

**Backend Health Check**

https://agentic-ai-backend-ynr9.onrender.com/health

**Database – MongoDB Atlas**

MongoDB Atlas is used as the cloud database. Database credentials are configured through backend environment variables.

### Source Code

GitHub Repository:

https://github.com/SanskuAi/Agentic-AI-CurioX-

---

## 10. Project Structure

The repository has separate frontend and backend directories.

```text
Agentic-AI-CurioX/
│
├── frontend/
│   ├── HTML pages
│   ├── CSS stylesheets
│   ├── JavaScript files
│   └── package.json
│
├── backend/
│   ├── agent/
│   ├── models/
│   ├── router/
│   ├── uploads/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

*This is a simplified overview. Refer to the repository for the complete file structure.*

---

## 11. Future Enhancements

The following improvements can make CurioX more reliable and suitable for real-world use:

- Citizen confirmation before final complaint closure.
- Reinspection request and reassignment workflow.
- Automated SLA monitoring and multi-level escalation.
- Complete audit history with timestamps and responsible users.
- Public dashboard with privacy-protected grievance statistics.
- Department performance and resolution-time analytics.
- Secure cloud storage for uploaded photographs.
- Geo-tagged evidence and improved location verification.
- Notifications for citizens and department officials.
- Improved duplicate complaint identification.

---

## 12. License and Acknowledgements

### License

The frontend and backend package configurations currently declare the ISC license. A root-level LICENSE file should also be included to clearly document the project's licensing terms.

### Acknowledgements

- Google Gemini API for smart complaint analysis and image assessment.
- MongoDB Atlas for cloud database services.
- Node.js and Express.js for backend development.
- Open-source libraries and tools used in the project.
- Vercel and Render for application hosting.

---

## Project Vision

CurioX aims to improve public grievance management by connecting citizens, administrators and government departments through a transparent and accountable resolution process.

Its central principle is:

**"A complaint should not be considered resolved just because its status changes. The resolution should be supported by evidence and verified through an accountable process."**

**CurioX – From Complaint to Verified Resolution.**