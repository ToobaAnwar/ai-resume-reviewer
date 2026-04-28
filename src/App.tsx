import { useState } from "react";
import { Loader, CheckCircle, AlertCircle, Zap } from "lucide-react";

export default function App() {
  const [jd, setJd] = useState("");
  const [resume, setResume] = useState("");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setBusy(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("http://localhost:5000/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ jd, resume }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const text = await response.text();
      setResult(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Review error:", err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center pt-12 pb-8 px-4">
          <div className="inline-flex items-center gap-2 mb-4 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            <Zap className="w-6 h-6 text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold">Resume Reviewer</h1>
          </div>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">Powered by AI • Instant Feedback • Real-Time Analysis</p>
        </div>

        {/* Main Container */}
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Job Description Card */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-200 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                Job Description
              </label>
              <textarea
                placeholder="Paste the Job Description here..."
                className="w-full h-64 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-purple-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 resize-none transition-all duration-300 group-hover:border-purple-500/50"
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                disabled={busy}
              />
              <div className="mt-2 text-xs text-gray-400">{jd.length} characters</div>
            </div>

            {/* Resume Card */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-200 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                Your Resume
              </label>
              <textarea
                placeholder="Paste your Resume here..."
                className="w-full h-64 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-purple-500/30 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 resize-none transition-all duration-300 group-hover:border-purple-500/50"
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                disabled={busy}
              />
              <div className="mt-2 text-xs text-gray-400">{resume.length} characters</div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleSubmit}
              disabled={!jd || !resume || busy}
              className="group relative px-8 py-4 rounded-full font-semibold text-white text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full group-hover:shadow-lg group-hover:shadow-purple-500/50 group-disabled:shadow-none transition-all duration-300"></div>
              <div className="relative flex items-center justify-center gap-2">
                {busy ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>Analyzing Resume...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Get AI Review</span>
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 animate-in fade-in">
              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-red-200">{error}</p>
            </div>
          )}

          {/* Results Card */}
          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white/10 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text">Analysis Results</h2>
                </div>
                <div className="bg-black/30 rounded-xl p-6 border border-gray-700/50 max-h-96 overflow-y-auto">
                  <pre className="text-gray-200 text-sm font-mono whitespace-pre-wrap break-words">{result}</pre>
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!result && !busy && (jd || resume) && (
            <div className="text-center py-12 text-gray-400">
              <p>Click "Get AI Review" to analyze your resume</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}