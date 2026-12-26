
import { useState } from "react";
import axios from "axios";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism-tomorrow.css";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import "./App.css";

const starterCode = `function calculateTotal(items) {
  let total = 0;

  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }

  return total;
}

console.log(calculateTotal([
  { price: 100 },
  { price: 200 }
]));`;

function App() {
  const [code, setCode] = useState(starterCode);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL ||
    "https://ai-code-reviewer-five-gamma.vercel.app";

  const reviewCode = async () => {
    if (!code.trim()) {
      setReview("Please enter some code before requesting a review.");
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

      const result =
        typeof response.data === "string"
          ? response.data
          : response.data?.review;

      setReview(result || "No review was returned. Please try again.");
    } catch (error) {
      console.error("Review error:", error.response?.data || error);

      setReview(
        error.response?.data?.message ||
          error.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearEditor = () => {
    setCode("");
    setReview("");
  };

  const copyReview = async () => {
    if (!review) return;

    try {
      await navigator.clipboard.writeText(review);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">{"</>"}</span>
          <span>Code<span className="brand-highlight">Lens</span></span>
        </a>

        <a
          className="github-link"
          href="https://github.com/kumar-sudhakar/Ai-Code-Reviewer"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </nav>

      <main className="main-container">
        <header className="hero">
          <span className="eyebrow">AI POWERED CODE REVIEW</span>

          <h1>
            Write better code.
            <br />
            <span>Build with confidence.</span>
          </h1>

          <p>
            Get helpful feedback on your code. Find bugs, improve
            performance, and write cleaner code with AI.
          </p>
        </header>

        <section className="workspace">
          {/* Code Editor */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>Code Editor</h2>
                <span className="panel-subtitle">JavaScript</span>
              </div>

              <span className="language-tag">JS</span>
            </div>

            <div className="editor-toolbar">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>

              <span className="filename">main.js</span>

              <button
                className="text-button"
                onClick={() => {
                  setCode(starterCode);
                  setReview("");
                }}
              >
                Load example
              </button>
            </div>

            <div className="editor-area">
              <Editor
                value={code}
                onValueChange={setCode}
                highlight={(value) =>
                  prism.highlight(
                    value,
                    prism.languages.javascript,
                    "javascript"
                  )
                }
                padding={16}
                textareaId="code-editor"
                className="code-editor"
                style={{
                  fontFamily: '"Fira Code", Consolas, monospace',
                  fontSize: 14,
                  lineHeight: 1.7,
                  minHeight: "340px",
                  width: "100%",
                }}
              />
            </div>

            <div className="editor-footer">
              <span>{code.length} characters</span>

              <button className="text-button" onClick={clearEditor}>
                Clear code
              </button>
            </div>

            <div className="review-action">
              <button
                className="review-button"
                onClick={reviewCode}
                disabled={loading || !code.trim()}
              >
                {loading ? "Analyzing code..." : "✦ Review My Code"}
              </button>
            </div>
          </div>

          {/* AI Review */}
          <div className="panel">
            <div className="panel-header">
              <div>
                <h2>AI Review</h2>
                <span className="panel-subtitle">
                  Your code analysis will appear here
                </span>
              </div>

              {review && !loading && (
                <button className="copy-button" onClick={copyReview}>
                  {copied ? "Copied!" : "Copy review"}
                </button>
              )}
            </div>

            <div className="review-content">
              {loading ? (
                <div className="empty-state">
                  <div className="loader" />
                  <h3>Reviewing your code...</h3>
                  <p>
                    Please wait while AI checks your code for bugs,
                    security issues, and improvements.
                  </p>
                </div>
              ) : review ? (
                <div className="markdown-content">
                  <Markdown rehypePlugins={[rehypeHighlight]}>
                    {review}
                  </Markdown>
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">{"</>"}</div>
                  <h3>Ready to review</h3>
                  <p>
                    Add your code in the editor and click Review My Code
                    to get your AI-powered analysis.
                  </p>
                </div>
              )}
            </div>

            <div className="review-footer">
              <span>AI-powered code analysis</span>
              <span>CodeLens</span>
            </div>
          </div>
        </section>

        <footer className="footer">
          Built for developers · Powered by Google Gemini
        </footer>
      </main>
    </div>
  );
}

export default App;
