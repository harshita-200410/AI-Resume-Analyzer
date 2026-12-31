# AI Resume Analyzer 🚀

**An AI-powered career preparation platform that analyzes resumes against job descriptions and helps candidates prepare for interviews.**

🌐 Live Demo: https://ai-resume-analyzer-rho-pink.vercel.app

📂 GitHub Repository: https://github.com/harshita-200410/AI-Resume-Analyzer

---

## 1. About the Project

AI Resume Analyzer is a full-stack web application designed to help job seekers understand how well their resumes match a particular job description.

Users can upload their resumes, provide a job description, and generate an AI-powered analysis report. The application uses Google's Gemini API to evaluate the resume and provide relevant career preparation insights.

The main objective of this project is to make resume evaluation and interview preparation easier through Generative AI.

## 2. Key Features

- **User Authentication:** User registration, login and logout functionality.
- **Resume Upload:** Upload PDF resumes through the frontend.
- **Job Description Analysis:** Compare the uploaded resume with a given job description.
- **AI-Powered Resume Analysis:** Generate insights using Google's Gemini API.
- **Match Score:** Get an AI-generated resume and job description match score.
- **Skill Gap Analysis:** Identify skills and qualifications that may be missing.
- **Interview Preparation:** Generate relevant interview questions based on the candidate's profile and job description.
- **Interview Reports:** Retrieve previously generated interview reports.
- **PDF Resume Generation:** Generate a resume PDF using Puppeteer.

*Note: Feature availability and end-to-end functionality should be verified against the deployed application.*

## 3. Technology Stack

### Frontend
- React.js
- JavaScript
- Vite
- React Router
- Axios
- HTML5
- CSS / SCSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- cookie-parser
- Multer
- pdf-parse
- Puppeteer

### Generative AI
- Google Gemini API
- @google/genai
- Zod
- zod-to-json-schema

### Deployment and Development Tools
- Git and GitHub
- Render (Backend Hosting)
- Vercel (Frontend Hosting)
- MongoDB Atlas (Cloud Database)
- Postman
- VS Code

## 4. Application Architecture

The application follows a client-server architecture.

**Frontend → Backend → AI Service / Database → Backend → Frontend**

### How the application works

1. The user interacts with the React frontend.
2. The frontend uses Axios to send HTTP requests to the Express backend.
3. Express receives the requests and routes them to the appropriate controller.
4. Authentication middleware verifies the user's JWT when protected routes are accessed.
5. Multer receives the uploaded resume file.
6. The backend processes the PDF content and prepares the input for the AI service.
7. The Gemini API receives the resume content and job description.
8. Gemini generates structured analysis data.
9. Zod schemas help validate the expected AI response structure.
10. Mongoose stores and retrieves application data from MongoDB.
11. The backend sends the response to the frontend.
12. React displays the generated analysis and interview report.

## 5. Understanding Important Backend Concepts

### Express.js and Middleware

Express.js is used to create the backend server and define API routes.

Middleware functions execute during the request-response cycle. They can process incoming requests, validate authentication, parse data and handle cookies.

Examples used in this project:

- `express.json()` – Parses incoming JSON request bodies.
- `cookie-parser` – Reads cookies sent by the browser.
- `cors()` – Allows the frontend and backend hosted on different origins to communicate.
- Authentication middleware – Verifies the JWT before allowing access to protected routes.

### Axios and API Communication

Axios is used in the frontend to communicate with the backend.

A reusable Axios instance is created using `axios.create()`.

```js
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});
```

- `baseURL` defines the backend URL.
- `withCredentials: true` allows browser requests to include credentials such as cookies.

### FormData and Multer

When uploading a PDF, the frontend uses the browser's `FormData` API.

```js
const formData = new FormData();

formData.append("jobDescription", jobDescription);
formData.append("selfDescription", selfDescription);
formData.append("resume", resumeFile);

const response = await api.post(
    "/api/interview/",
    formData
);
```

**Why FormData?**

Normal JSON requests are suitable for text and structured data, but file uploads require multipart form data.

Multer is Express middleware that receives uploaded files and makes their information available to the backend.

It can provide file information through `req.file`. When memory storage is used, the uploaded file's buffer can be accessed through `req.file.buffer`.

Multer receives the file; it does not itself extract the PDF's readable text.

### PDF Parsing

The PDF processing library is used to extract readable text from uploaded PDF files.

The general flow is:

```text
PDF Upload
    ↓
Multer receives the file
    ↓
File buffer
    ↓
PDF text extraction
    ↓
Extracted resume content
    ↓
Gemini API
```

### Gemini API Integration

The Google Gemini API is used to analyze the resume against the job description.

The backend sends the relevant information to the AI model and receives a generated response.

The project uses structured output with Zod schemas and `zod-to-json-schema` to define the expected response format.

This helps maintain a predictable response structure instead of relying entirely on unstructured text.

### MongoDB and Mongoose

MongoDB is used to store application data.

Mongoose provides a schema-based way to interact with MongoDB through models.

The application uses MongoDB Atlas as its cloud database.

The database connection string is stored in an environment variable rather than being hardcoded into the source code.

### JWT Authentication and Cookies

JWT (JSON Web Token) is used for authentication.

General authentication flow:

```text
User Login
    ↓
Backend verifies credentials
    ↓
Password verification using bcrypt
    ↓
JWT generated
    ↓
JWT stored in an HTTP cookie
    ↓
Browser sends cookie with future requests
    ↓
Authentication middleware verifies JWT
    ↓
Protected route is accessed
```

- `bcryptjs` is used for password hashing and verification.
- `jsonwebtoken` is used to generate and verify JWTs.
- `cookie-parser` reads cookies from incoming requests.

### Puppeteer

Puppeteer is a Node.js library used to control a browser programmatically.

In this project, it is used for PDF generation.

The general process is:

```text
Resume Data
    ↓
HTML / Resume Template
    ↓
Puppeteer Browser
    ↓
PDF Generation
    ↓
PDF Response
```

## 6. Project Structure

The project is organized into separate frontend and backend applications.

```text
AI-Resume-Analyzer/
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── pages/
│   │   │   │   └── components/
│   │   │   │
│   │   │   └── interview/
│   │   │       ├── pages/
│   │   │       └── ...
│   │   │
│   │   ├── app.routes.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── .gitignore
│   ├── package.json
│   └── vite.config.js
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   └── app.js
│   │
│   ├── server.js
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

*This is a simplified structure. Additional controllers, models, services and components are present in the application.*

## 7. API Routes

The backend exposes the following API routes.

### Authentication APIs

Base URL: `/api/auth`

| Method | Endpoint | Purpose |

| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate a user |
| GET | `/logout` | Log out the user |
| GET | `/get-me` | Retrieve the authenticated user's details |

### Interview APIs

Base URL: `/api/interview`

| Method | Endpoint | Purpose |

| POST | `/` | Generate an AI interview report |
| GET | `/` | Retrieve all interview reports of the logged-in user |
| GET | `/report/:interviewId` | Retrieve a specific interview report |
| POST | `/resume/pdf/:interviewReportId` | Generate a resume PDF |

## 8. Environment Variables

Sensitive information such as API keys, database credentials and authentication secrets should never be hardcoded or uploaded to GitHub.

### Backend Environment Variables

Create a `.env` file inside the Backend folder.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
```

Use the exact variable names referenced in your backend code.

### Frontend Environment Variables

Create a `.env` file inside the Frontend folder.

```env
VITE_API_URL=http://localhost:3000
```

For production, the frontend uses the deployed backend URL:

```env
VITE_API_URL=https://ai-resume-analyzer-jdys.onrender.com
```

**Important:** Vite exposes variables prefixed with `VITE_` to frontend code. Never store private API keys or database credentials in frontend environment variables.

## 9. Running the Project Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Google Gemini API key
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/harshita-200410/AI-Resume-Analyzer.git
```

```bash
cd AI-Resume-Analyzer
```

### Step 2: Set up the backend

```bash
cd Backend
npm install
```

Create a `.env` file and add the backend environment variables.

Start the backend:

```bash
npm run dev
```

The backend runs locally on port 3000 by default.

### Step 3: Set up the frontend

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file containing the frontend API URL.

Start the frontend:

```bash
npm run dev
```

The Vite development server typically runs at:

```text
http://localhost:5173
```

## 10. Deployment

The application is deployed using separate hosting services for the frontend and backend.

### Backend Deployment – Render

The Node.js and Express backend is hosted on Render.

Deployment configuration:

| Setting | Value |
|---|---|
| Service Type | Web Service |
| Root Directory | Backend |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Plan | Free |

The backend uses `process.env.PORT` because hosting platforms assign their own port.

Example:

```js
const PORT = process.env.PORT || 3000;
```

Backend production URL:

https://ai-resume-analyzer-jdys.onrender.com

Environment variables such as `MONGO_URI`, `JWT_SECRET` and the Gemini API key are configured in Render's dashboard.

### Frontend Deployment – Vercel

The React and Vite frontend is hosted on Vercel.

Deployment configuration:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | Frontend |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Frontend environment variable:

```env
VITE_API_URL=https://ai-resume-analyzer-jdys.onrender.com
```

Frontend production URL:

https://ai-resume-analyzer-rho-pink.vercel.app

### How Frontend and Backend Communicate in Production

```text
User's Browser
      |
      v
Vercel - React Frontend
      |
      | Axios HTTP Requests
      v
Render - Express Backend
      |
      |-------------------|
      v                   v
MongoDB Atlas         Gemini API
      |                   |
      |-------------------|
              |
              v
       Backend Response
              |
              v
        React Frontend
```

### Important Deployment Concepts

**1. Environment Variables**

Environment variables store configuration and secrets separately from source code.

They allow the same application code to run in different environments, such as local development and production.

**2. CORS**

Cross-Origin Resource Sharing (CORS) controls which frontend origins are allowed to communicate with the backend.

Since the frontend and backend are hosted on different domains, the backend must allow the deployed frontend origin.

**3. Cookies in Production**

When authentication uses cookies across different frontend and backend domains, cookie settings must support cross-site requests.

Production cookie settings may require:

- `sameSite: "none"`
- `secure: true`
- `httpOnly: true`

The frontend must also send requests with credentials enabled.

**4. Case-Sensitive File Imports**

Production hosting environments such as Vercel use Linux, where filenames are case-sensitive.

For example:

```js
import Login from "./features/auth/pages/Login";
```

This import will not resolve a file named `login.jsx` on a case-sensitive filesystem.

Always match the actual filename and spelling.

**5. Automatic Deployment**

After pushing changes to the connected GitHub repository, Vercel can automatically create a new deployment.

The latest successful production deployment is associated with the production domain.

**6. Free Hosting Limitations**

Free hosting plans may have resource limits and backend sleep or cold-start delays.

The application may take longer to respond when a sleeping backend receives its first request.

---

## 11. Git and GitHub Workflow

Git is a version control system used to track changes in the project.

GitHub hosts the repository online and makes the source code accessible.

### Initialize Git

```bash
git init
```

### Check repository status

```bash
git status
```

### Stage changes

```bash
git add .
```

### Commit changes

```bash
git commit -m "Describe your changes"
```

### Connect the remote repository

```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
```

### Push changes

```bash
git push -u origin main
```

For future updates:

```bash
git add .
git commit -m "Updated project"
git push
```

### Why .gitignore is important

The `.gitignore` file tells Git which files should not be tracked.

Examples:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
*.log
```

Never upload:

- API keys
- MongoDB connection strings
- JWT secrets
- Private credentials
- `node_modules`

If a secret is accidentally pushed to GitHub, removing it from the latest commit is not enough. Rotate the exposed credential as well.

---

## 12. Common Issues and Troubleshooting

| Problem | Possible Reason | Solution |
|---|---|---|
| MongoDB connection failure | Incorrect URI or network access | Verify MongoDB credentials and Atlas network access |
| CORS error | Frontend origin not allowed | Configure the correct production frontend URL |
| API requests fail after deployment | Frontend still calling localhost | Use `VITE_API_URL` |
| Login cookie not working | Cross-site cookie configuration | Check SameSite, Secure and credentials settings |
| PDF upload fails | Incorrect FormData or Multer configuration | Verify the upload field name and backend middleware |
| Vercel build fails | Incorrect import paths | Check filenames and capitalization |
| Backend takes time to respond | Free hosting cold start | Allow time for the backend to wake up |
| AI request fails | Missing or invalid API key | Verify backend environment variables and API availability |

---

## 13. Learning Outcomes

Through this project, I worked with and learned about:

- Building a full-stack application using React and Node.js.
- Creating REST APIs using Express.js.
- Connecting a backend application to MongoDB Atlas.
- Implementing JWT-based authentication.
- Understanding cookies and protected routes.
- Uploading files using FormData and Multer.
- Understanding PDF text extraction.
- Integrating the Google Gemini API.
- Working with structured AI responses using Zod.
- Using Axios for frontend-backend communication.
- Managing configuration through environment variables.
- Using Git and GitHub for version control.
- Deploying a backend on Render and a frontend on Vercel.
- Understanding production deployment issues such as CORS, environment variables and case-sensitive imports.

## 14. Future Improvements

- Improve error handling and validation.
- Add more detailed resume feedback.
- Improve the generated interview preparation experience.
- Add more resume templates.
- Improve PDF generation and formatting.
- Add automated tests.
- Improve production performance and reliability.

---

## 15. Author

**Harshita Sharma**

B.Tech Graduate | Aspiring Software Developer

Interested in Full-Stack Development, Backend Engineering, Cloud and Devops.

---

⭐ If you find this project interesting, feel free to explore the repository and the live demo!
