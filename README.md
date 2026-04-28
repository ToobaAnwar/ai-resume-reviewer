# AI Resume Reviewer 🚀

A modern, AI-powered resume analysis tool built with React, TypeScript, and Google's Gemini API. Get instant, intelligent feedback on how well your resume matches job descriptions.

![Modern UI](https://img.shields.io/badge/UI-Modern_2026-blue?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Gemini_2.5_Flash-green?style=flat-square)
![Tech Stack](https://img.shields.io/badge/Stack-React_•_TypeScript_•_Vite-orange?style=flat-square)

## ✨ Features

- **🤖 AI-Powered Analysis**: Uses Google's Gemini 2.5 Flash for intelligent resume evaluation
- **🎨 Modern 2026 UI**: Glassmorphism design with gradient backgrounds and smooth animations
- **📊 Detailed Scoring**: Get match scores, missing keywords, and actionable suggestions
- **⚡ Fast & Local**: Frontend runs locally, API calls to Gemini for instant results
- **📱 Responsive Design**: Works perfectly on desktop and mobile devices
- **🔒 Secure**: Your data stays local, only job descriptions and resumes are sent to AI

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS with custom glassmorphism effects
- **Icons**: Lucide React
- **Backend**: Node.js, Express
- **AI**: Google Gemini 2.5 Flash API
- **Build**: Vite with React Compiler

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ToobaAnwar/ai-resume-reviewer.git
   cd ai-resume-reviewer
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Set up your Gemini API key**

   Copy the example environment file and add your API key:
   ```bash
   cd backend
   cp .env.example .env
   ```

   Edit the `.env` file and replace `your_gemini_api_key_here` with your actual API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

5. **Start the development servers**

   **Terminal 1 - Backend:**
   ```bash
   cd backend
   node server.js
   ```

   **Terminal 2 - Frontend:**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to `http://localhost:5173/` (or the port shown in terminal)

## 📖 Usage

1. **Paste Job Description**: Copy and paste the job description you're applying for
2. **Paste Your Resume**: Copy and paste your resume content
3. **Get AI Review**: Click the "Get AI Review" button
4. **Review Results**: Get detailed analysis including:
   - Match score (out of 100)
   - Missing keywords
   - Specific suggestions for improvement

## 🎯 API Endpoints

### POST `/review`

Analyzes a resume against a job description using AI.

**Request Body:**
```json
{
  "jd": "Job description text here...",
  "resume": "Resume text here..."
}
```

**Response:**
```json
"Here's a comparison of your resume with the job description:

1. Match Score (out of 100): 75/100

2. Missing Keywords: TypeScript, Node.js, AWS

3. Suggestions:
- Add more experience with TypeScript
- Include cloud platform experience
- Highlight leadership skills"
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
ai-resume-reviewer/
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   ├── index.css        # Global styles
│   └── assets/          # Static assets
├── backend/
│   ├── server.js        # Express server with Gemini API
│   ├── package.json     # Backend dependencies
│   └── .env            # Environment variables (API key)
├── public/             # Public assets
├── package.json        # Frontend dependencies
├── vite.config.ts      # Vite configuration
└── tailwind.config.js  # Tailwind CSS configuration
```

## 🎨 UI Features

- **Glassmorphism Design**: Frosted glass effects with backdrop blur
- **Gradient Backgrounds**: Dynamic purple and blue gradients
- **Smooth Animations**: Fade-in effects and hover transitions
- **Modern Typography**: Clean, readable fonts with proper hierarchy
- **Interactive Elements**: Hover effects and loading states
- **Character Counters**: Real-time feedback on input length

## 🔐 Security & Privacy

- Your resume and job description data is sent to Google's Gemini API for analysis
- No data is stored permanently on our servers
- API key is required and should be kept secure
- All processing happens through secure HTTPS connections
- **Never commit your `.env` file to version control** - it contains sensitive API keys

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Gemini](https://ai.google.dev/) for the AI capabilities
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [Lucide React](https://lucide.dev/) for the beautiful icons
- [Vite](https://vitejs.dev/) for the fast build tool

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/ai-resume-reviewer/issues) page
2. Create a new issue with detailed information
3. Include your error logs and system information

---

**Made with ❤️ and AI in 2026**

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
