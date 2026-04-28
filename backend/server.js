const express = require("express");
const axios = require("axios");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

console.log("Current working directory:", process.cwd());
console.log(".env file exists:", fs.existsSync('.env'));

if (fs.existsSync('.env')) {
  const envContent = fs.readFileSync('.env', 'utf8');
  console.log(".env content:", envContent);
}

require("dotenv").config({ path: path.resolve(__dirname, '.env') });

console.log("Environment variables loaded:");
console.log("GEMINI_API_KEY exists:", !!process.env.GEMINI_API_KEY);
console.log("GEMINI_API_KEY value:", process.env.GEMINI_API_KEY ? "SET" : "NOT SET");

// Temporary: set API key directly for testing
if (!process.env.GEMINI_API_KEY) {
  process.env.GEMINI_API_KEY = 'AIzaSyB3BMIMgShZldHEDG6P9c_VVjpemed1dAQ';
  console.log("Set API key manually for testing");
}

const app = express();
app.use(cors());
app.use(express.json());

app.post("/review", async (req, res) => {
  console.log("POST /review endpoint hit");
  const { jd, resume } = req.body;
  console.log("Received JD and resume");

  const prompt = `
  Compare this resume with job description.

  Job Description:
  ${jd}

  Resume:
  ${resume}

  Give:
  1. Match score (out of 100)
  2. Missing keywords
  3. Suggestions
  `;

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log("API Key loaded:", apiKey ? "YES" : "NO");
    console.log("API Key length:", apiKey?.length || 0);
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set in .env");
    }

    console.log("Making Gemini API request...");
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      }
    );

    console.log("Gemini API response received");
    res.send(response.data.candidates[0].content.parts[0].text);
  } catch (err) {
    console.error("Review API error:", err?.response?.data || err?.message || err);
    console.error("Full error:", JSON.stringify(err, null, 2));
    
    const errorMessage = err?.response?.data?.error?.message || err?.message || "Unknown error";
    const errorCode = err?.response?.status;
    
    res
      .status(500)
      .send({
        error: "Error processing review",
        details: errorMessage,
        statusCode: errorCode,
        apiResponse: err?.response?.data
      });
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
