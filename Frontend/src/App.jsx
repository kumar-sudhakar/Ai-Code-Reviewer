
import { useState } from "react";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/themes/prism-tomorrow.css";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from "axios";
import {
  Code2,
  Sparkles,
  Terminal,
  ShieldCheck,
  Zap,
  RotateCcw,
  Copy,
  Check,
  LoaderCircle,
  Bug,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const starterCode = `function calculateTotal(items) {
  let total = 0;

  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }

  return total;
}

console.log(calculateTotal([
  { price: 100 },
  { price: 200 },
]));`;

function App() {
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  async function reviewCode() {
    if (!code.trim()) {
      setReview("Please enter some code before requesting a review.");
      return;
    }

    if (!backendUrl) {
      setReview("Backend URL is missing. Please check your frontend .env file.");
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

      setReview(result || "The AI could not generate a review.");
    } catch (error) {
      console.error("Review Error:", error.response?.data || error);

      setReview(
        error.response?.data?.message ||
          error.message ||
          "Unable to connect to the backend. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function clearCode() {
    setCode("");
    setReview("");
  }

  async function copyReview() {
    if (!review) return;

    try {
      await navigator.clipboard.writeText(review);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  function loadExample() {
    setCode(starterCode);
    setReview("");
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#080b14] text-white">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-white/[0.08] bg-[#080b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 shadow-lg shadow-violet-500/20">
              <Code2 size={22} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                Code<span className="text-violet-400">Lens</span>
              </h1>
              <p className="text-[10px] tracking-[2px] text-gray-500">
                AI CODE REVIEWER
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm text-gray-400 sm:flex">
            <a href="#workspace" className="transition hover:text-white">
              Workspace
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>

            <a
              href="https://github.com/kumar-sudhakar/Ai-Code-Reviewer"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 transition hover:border-violet-400/50 hover:bg-white/5 hover:text-white"
            >
              <Code2 size={16} />
              GitHub
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative z-10 mx-auto max-w-4xl px-5 pb-12 pt-16 text-center md:pt-20">

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-300">
          <Sparkles size={14} />
          Powered by AI
          <span className="h-1 w-1 rounded-full bg-violet-400" />
          Smart Code Analysis
        </div>

        <h2 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Write Better Code.
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Ship With Confidence.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
          Get intelligent code reviews in seconds. Find bugs, improve
          performance, strengthen security, and write cleaner code with
          the power of AI.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-500">
          <span className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-emerald-400" />
            Code Quality
          </span>
          <span className="flex items-center gap-2">
            <Zap size={15} className="text-yellow-400" />
            Fast Analysis
          </span>
          <span className="flex items-center gap-2">
            <Bug size={15} className="text-rose-400" />
            Bug Detection
          </span>
        </div>
      </header>

      {/* Workspace */}
      <main
        id="workspace"
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 md:px-8"
      >

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold">Code Workspace</h3>
            <p className="mt-1 text-xs text-gray-500">
              Write or paste your code to get an instant AI review.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-xs text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Ready to review
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Editor Panel */}
          <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101522]/90 shadow-2xl shadow-black/20">

            {/* Editor Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
                  <Terminal size={18} />
                </div>

                <div>
                  <h4 className="text-sm font-semibold">Code Editor</h4>
                  <p className="text-[11px] text-gray-500">
                    JavaScript
                  </p>
                </div>
              </div>

              <span className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-gray-400">
                JS
              </span>
            </div>

            {/* Editor Toolbar */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                <span className="ml-2 text-xs text-gray-500">
                  main.js
                </span>
              </div>

              <button
                onClick={loadExample}
                className="flex items-center gap-1.5 text-xs text-violet-400 transition hover:text-violet-300"
              >
                <Lightbulb size={14} />
                Load example
              </button>
            </div>

            {/* Code Input */}
            <div className="relative min-h-[380px] flex-1 overflow-auto bg-[#0b101c] p-3 sm:p-5">

              {!code && (
                <div className="pointer-events-none absolute left-5 top-5 z-10 text-sm text-gray-600">
                  // Write your JavaScript code here...
                  <br />
                  // Or click "Load example" above.
                </div>
              )}

              <Editor
                textareaId="code-editor"
                value={code}
                onValueChange={setCode}
                highlight={(value) =>
                  prism.highlight(
                    value,
                    prism.languages.javascript || prism.languages.clike,
                    "javascript"
                  )
                }
                padding={12}
                style={{
                  fontFamily: '"Fira Code", Consolas, monospace',
                  fontSize: 13,
                  lineHeight: 1.9,
                  minHeight: "340px",
                  width: "100%",
                  backgroundColor: "transparent",
                  color: "#e2e8f0",
                }}
              />
            </div>

            {/* Editor Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] px-5 py-4">

              <div className="text-xs text-gray-500">
                {code.length} characters
              </div>

              <button
                onClick={clearCode}
                disabled={!code && !review}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-gray-400 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RotateCcw size={14} />
                Clear
              </button>
            </div>

            {/* Review Button */}
            <div className="px-5 pb-5">
              <button
                onClick={reviewCode}
                disabled={!code.trim() || loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-4 text-sm font-bold shadow-lg shadow-violet-600/20 transition hover:scale-[1.01] hover:from-violet-500 hover:to-blue-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Analyzing your code...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Review My Code
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Review Results Panel */}
          <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101522]/90 shadow-2xl shadow-black/20">

            {/* Results Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Sparkles size={18} />
                </div>

                <div>
                  <h4 className="text-sm font-semibold">
                    AI Review Results
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    Intelligent code analysis
                  </p>
                </div>
              </div>

              {review && !loading && (
                <button
                  onClick={copyReview}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400 transition hover:border-violet-400/40 hover:text-white"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              )}
            </div>

            {/* Results Body */}
            <div className="min-h-[380px] flex-1 overflow-y-auto bg-[#0b101c] p-5 sm:p-6">

              {loading ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10">
                    <LoaderCircle
                      size={30}
                      className="animate-spin text-violet-400"
                    />
                  </div>

                  <h3 className="text-lg font-semibold">
                    Analyzing your code
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
                    AI is checking your code for bugs, performance issues,
                    security risks, and improvements.
                  </p>
                </div>
              ) : review ? (
                <div className="prose prose-invert max-w-none break-words text-sm leading-7">
                  <Markdown rehypePlugins={[rehypeHighlight]}>
                    {review}
                  </Markdown>
                </div>
              ) : (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-gray-500">
                    <Code2 size={30} />
                  </div>

                  <h3 className="text-lg font-semibold text-gray-300">
                    Ready for your code
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
                    Your AI-generated code review will appear here.
                    Submit your code to get started.
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-3 text-left">

                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <Bug size={17} className="mb-2 text-rose-400" />
                      <p className="text-xs font-semibold text-gray-300">
                        Bug Detection
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        Find potential errors
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <Zap size={17} className="mb-2 text-yellow-400" />
                      <p className="text-xs font-semibold text-gray-300">
                        Optimization
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        Improve performance
                      </p>
                    </div>

                  </div>
                </div>
              )}
            </div>

            {/* Results Footer */}
            <div className="flex items-center gap-2 border-t border-white/[0.07] px-5 py-4 text-xs text-gray-500">
              <ShieldCheck size={15} className="text-emerald-400" />
              AI-powered analysis
              <span className="ml-auto">Review responsibly</span>
            </div>
          </section>
        </div>
      </main>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 border-t border-white/[0.07] bg-[#0b101c]/60 px-5 py-16 md:px-8"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-violet-400">
              Powerful Features
            </p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              Everything your code needs
            </h3>
            <p className="mt-3 text-sm text-gray-500">
              Improve code quality with intelligent AI assistance.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              {
                icon: <Bug size={22} />,
                title: "Bug Detection",
                description:
                  "Identify potential bugs and logical errors before they become problems.",
                color: "text-rose-400",
                bg: "bg-rose-500/10",
              },
              {
                icon: <Zap size={22} />,
                title: "Performance",
                description:
                  "Discover inefficient code and learn how to optimize performance.",
                color: "text-yellow-400",
                bg: "bg-yellow-500/10",
              },
              {
                icon: <ShieldCheck size={22} />,
                title: "Code Quality",
                description:
                  "Get suggestions for cleaner, more maintainable code.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/[0.08] bg-[#101522]/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#141b2b]"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} ${feature.color}`}
                >
                  {feature.icon}
                </div>

                <h4 className="text-base font-semibold">
                  {feature.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {feature.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] px-5 py-7 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

          <div>
            <p className="text-sm font-semibold">
              Code<span className="text-violet-400">Lens</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Built to help developers write better code.
            </p>
          </div>

          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} AI Code Reviewer. All rights reserved.
          </p>

        </div>
      </footer>
    </div>
  );
}

export default App;
