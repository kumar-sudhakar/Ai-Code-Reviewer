# 🤖 AI Code Reviewer

An AI-powered code review application that analyzes source code and provides **intelligent feedback, suggestions, and improvements**. The application uses **Google Gemini API** to review code and help developers identify issues and improve code quality.

## 🚀 Live Demo

> coming soon

## 📂 GitHub Repository

[AI Code Reviewer](https://github.com/kumar-sudhakar/Ai-Code-Reviewer)

---

## ✨ Features

* 🤖 **AI-Powered Code Review** — Get automated feedback on your code using Google Gemini.
* 📝 **Code Editor** — Write or paste code directly into the application.
* 🔍 **Code Analysis** — Identify potential bugs, code-quality issues, and improvements.
* 💡 **Suggestions** — Receive recommendations for cleaner and more efficient code.
* 🎨 **Syntax Highlighting** — Code is displayed with syntax highlighting for better readability.
* 📄 **Markdown Response** — AI responses are rendered in a clean and readable format.
* ⚡ **Fast API Communication** — Frontend communicates with the backend using Axios.
* 📱 **Responsive UI** — Works across different screen sizes.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Simple Code Editor
* PrismJS
* React Markdown
* Rehype Highlight

### Backend

* Node.js
* Express.js
* Google Gemini API
* CORS
* dotenv

### AI

* Google Gemini API

---

## 🏗️ Project Structure

```text
Ai-Code-Reviewer/
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── Backend/
│   ├── routes/
│   │   └── ai.routes.js
│   ├── app.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kumar-sudhakar/Ai-Code-Reviewer.git
```

```bash
cd Ai-Code-Reviewer
```

---

## 🎨 Frontend Setup

Navigate to the frontend folder:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

---

## 🖥️ Backend Setup

Open another terminal and navigate to the backend folder:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
GOOGLE_GEMINI_KEY=your_gemini_api_key
```

Start the backend server:

```bash
npm start
```

or, if using nodemon:

```bash
npx nodemon app.js
```

The backend API runs on:

```text
http://localhost:3000
```

---

## 🔑 API Configuration

This project uses the **Google Gemini API** for AI-powered code analysis.

Create your API key and add it to the backend `.env` file:

```env
GOOGLE_GEMINI_KEY=your_api_key_here
```

**Important:** Never upload your `.env` file or expose your API key publicly.

Make sure `.env` is included in `.gitignore`:

```text
.env
node_modules
```

---

## 🔄 How It Works

```text
User enters code
       ↓
React Code Editor
       ↓
Axios API Request
       ↓
Express Backend
       ↓
Google Gemini API
       ↓
AI Code Analysis
       ↓
Backend Response
       ↓
React Markdown
       ↓
Review displayed to user
```

---

## 📡 API Endpoint

### Get Code Review

**Endpoint:**

```text
POST /ai/get-review
```

**Request:**

```json
{
  "code": "const add = (a, b) => a + b;"
}
```

**Response:**

The backend returns an AI-generated review containing suggestions, possible issues, and improvements for the submitted code.

---

## 🧠 Example Review

### Input

```javascript
function add(a, b) {
  return a + b;
}
```

### AI Review

The AI can provide feedback such as:

* Code readability
* Potential improvements
* Best practices
* Performance considerations
* Possible bugs
* Alternative implementations

---

## 🎯 Project Goals

The main goals of this project are:

* Learn how to integrate AI APIs into a web application.
* Understand frontend-backend communication.
* Practice building REST APIs with Express.js.
* Create a practical developer-focused AI tool.
* Improve code-review and software-development workflows.

---

## 🔮 Future Improvements

Some planned improvements include:

* 🔐 User authentication
* 💾 Save previous code reviews
* 📚 Review history
* 🌙 Dark/Light mode
* 📁 Upload code files
* 👨‍💻 Support for multiple programming languages
* 📊 Code quality scoring
* 🔗 GitHub repository integration
* 🚀 Deploy frontend and backend

---

## 👨‍💻 Author

**Sudhakar Kumar**

MERN Stack Developer

* GitHub: [kumar-sudhakar](https://github.com/kumar-sudhakar)
* LinkedIn: [Sudhakar Kumar](https://linkedin.com/in/sudhakar-kumar-a23268349)
* LeetCode: [Sudhakar_Kumar_18](https://leetcode.com/u/Sudhakar_Kumar_18/)

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

---

## 📄 License

This project is created for learning and development purposes.
