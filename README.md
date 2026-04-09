# 🏏 PlayWise 11

**PlayWise 11** is an AI-powered Fantasy Sports (Cricket & Football) Web Application built using React.js and Vite. It revolutionizes fantasy sports by moving away from dull "Auto-Pick" buttons and instead brings you an **Explainable AI** that builds teams based on your personal match insights and provides tradeoff analyses.

Furthermore, it offers a real-time, highly gamified **Friends Contest Mode** full of banter, live animations, and dynamic leaderboards that keep you on the edge of your seat.

## ✨ Key Features

- 🧠 **Explainable AI Team Generation:** Share your gut feelings (pitch reads, toss expectations, and key player picks). The AI factors this in to generate an optimal XI and explains *why* it made certain tradeoffs.
- 🎮 **Gamified Contest Rooms:** Real-time simulated leaderboards mimicking live match anxiety. Complete with point flashes, streaks, badges (e.g., King 👑, On Fire 🔥), and a podium finish.
- 💬 **Live Banter & Chat:** Talk trash and celebrate with friends right inside the contest room using the built-in chat.
- 🤖 **Global AI Assistant:** A floating, animated AI Coach available anywhere in the app to provide instant statistics, differential player picks, and captaincy tips.
- 🎨 **Premium Aesthetic:** Features a stunning "Dark Mode Glassmorphism" UI with vibrant gradients, stagger animations, and micro-interactions.

## 🛠️ Tech Stack

- **Frontend Framework:** React.js
- **Build Tool:** Vite
- **Routing:** React Router v7
- **Styling:** Custom CSS (Glassmorphism, CSS Animations, CSS Variables)
- **Data & State Management:** `localStorage` is cleverly utilized to mock a persistent backend (saving users, teams, and chat history locally across sessions). Static utilities provide mock match/player data.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. **Clone the repository** or download the source code:
   ```bash
   git clone <your-repo-url>
   ```

2. **Navigate into the project directory:**
   ```bash
   cd playwise11
   ```

3. **Install NPM packages:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port Vite provides in your terminal) to experience PlayWise 11!

## 📂 Project Structure

- `/src/pages/` — Main view components (Dashboard, MatchDetail, ContestRoom, etc.)
- `/src/components/` — Reusable elements like the AI ChatPanel, Navbar, and Layout.
- `/src/utils/` — Core logic including `aiEngine.js` for simulated intelligence and `scoring.js` for fantasy points.
- `/src/data/` — Static JS modules holding robust mock arrays for matches and players.

---

*Made with ❤️ for Fantasy Sports Enthusiasts.*
