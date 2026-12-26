
import { useState } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from "axios";

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // AI Code Review Function
  async function reviewCode() {
    if (!code.trim()) {
      setReview("Please enter some code to review.");
      return;
    }

    if (!backendUrl) {
      setReview("Backend URL is missing. Check your frontend .env file.");
      return;
    }

    setLoading(true);
    setReview("");

    try {
      const response = await axios.post(
        `${backendUrl.replace(/\/$/, "")}/ai/get-review`,
        { code },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 60000,
        }
      );

      setReview(
        response.data.review ||
        "The AI could not generate a review."
      );

    } catch (err) {
      console.error("Review Error:", err.response?.data || err);

      setReview(
        err.response?.data?.message ||
        err.message ||
        "Error connecting to backend. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white flex flex-col">

      <h1 className="text-3xl font-bold text-center py-6">
        ⚡ AI Code Reviewer
      </h1>

      <main className="flex flex-1 flex-col lg:flex-row gap-6 px-4 md:px-8 pb-8 w-full">

        {/* Code Editor */}
        <div className="flex-1 min-h-[450px] bg-black/80 border border-gray-700 rounded-2xl shadow-lg p-4 flex flex-col">

          <h2 className="text-lg font-semibold mb-3">
            Your Code
          </h2>

          <div className="flex-1 overflow-auto rounded-lg border border-gray-800 relative bg-[#0c0c0c]">

            {code.trim() === "" && (
              <span className="absolute top-3 left-3 text-gray-500 pointer-events-none z-10">
                Enter your code here...
              </span>
            )}

            <Editor
              value={code}
              onValueChange={setCode}
              highlight={(code) =>
                prism.highlight(
                  code,
                  prism.languages.javascript || prism.languages.clike,
                  "javascript"
                )
              }
              padding={12}
              style={{
                fontFamily: '"Fira Code", monospace',
                fontSize: 15,
                minHeight: "100%",
                width: "100%",
                backgroundColor: "transparent",
                color: "white",
                outline: "none",
              }}
            />
          </div>

          <button
            onClick={reviewCode}
            disabled={!code.trim() || loading}
            className={`mt-4 px-6 py-3 rounded-xl font-semibold shadow-lg transition ${
              code.trim() && !loading
                ? "bg-purple-600 hover:bg-purple-700 text-white"
                : "bg-gray-700 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "🔍 Reviewing..." : "🚀 Review Code"}
          </button>
        </div>

        {/* AI Review Output */}
        <div className="flex-1 min-h-[450px] bg-gray-800/80 border border-gray-700 rounded-2xl shadow-lg p-5 overflow-y-auto">

          <h2 className="text-lg font-semibold mb-4">
            AI Review Results
          </h2>

          {loading ? (
            <p className="text-center text-lg font-semibold text-purple-400 animate-pulse">
              Analyzing your code...
            </p>
          ) : review ? (
            <div className="prose prose-invert max-w-none break-words">
              <Markdown rehypePlugins={[rehypeHighlight]}>
                {review}
              </Markdown>
            </div>
          ) : (
            <p className="text-gray-400 text-center mt-10">
              Your AI code review will appear here.
            </p>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;
