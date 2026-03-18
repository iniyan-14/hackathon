# AlgoLens AI - Code Complexity Analyzer Agent

A sophisticated AI-powered tool to analyze code complexity, detect algorithm patterns, and estimate Big-O performance.

## 🚀 Features
- **GitHub Repository Analysis**: Automatically clones and parses entire repos.
- **Snippet Mode**: Instant analysis for pasted code.
- **Pattern Detection**: Identifies Dynamic Programming, Greedy, Divide & Conquer, and more.
- **Big-O Estimation**: Calculates time complexity using AST and heuristic analysis.
- **Modern UI**: Futuristic dark theme with glassmorphism and smooth animations.

## 🛠 Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Lucide icons.
- **Backend**: FastAPI (Python), AST Analysis engine.

## 🏁 Getting Started

### Backend
1. Navigate to `/backend`
2. Install dependencies: `pip install -r requirements.txt`
3. Run the server: `uvicorn main:app --reload --port 8000`

### Frontend
1. Navigate to `/frontend`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure
- `/backend`: FastAPI services for cloning, parsing, and analysis.
- `/frontend`: Next.js application with sophisticated UI components.
