# CodeFlow Visualizer 🚀

**CodeFlow Visualizer** is a high-performance, interactive programming runtime simulator designed to help developers visualize how code executes across different languages. Whether you're debugging complex asynchronous JavaScript, exploring Python's `asyncio`, or understanding Go's Goroutines, CodeFlow provides a crystal-clear window into the machine.

## ✨ Features

- **Multi-Language Support**: Visualize execution flows for **JavaScript, TypeScript, Python, Java, C++, and Go**.
- **The "Brain" (AI Integration)**:
  - **Batch Step Explanations**: Uses Google Gemini to generate high-context explanations for every single execution step in one request.
  - **Full Code Analysis**: Deep-dive into the architectural logic of your entire snippet with a dedicated "AI Explain" modal.
- **Interactive Runtime Environment**:
  - **Call Stack & Memory**: Monitor stack frames and heap allocations (C++ mode).
  - **Event Loop & Schedulers**: Watch the JavaScript Event Loop or Go Scheduler move between Task and Microtask phases.
  - **Live Console**: Real-time output synchronization with the simulation.
- **Modern Command Center**:
  - **Autoplay & Speed**: Variable playback speeds from 0.5x (slow-motion learning) to 10x (fast-forwarding).
  - **Keyboard Mastery**: Full hotkey support for power users (Enter, Space, R, Arrow Keys).
- **Responsive Design**: A sleek, dark-themed IDE experience built with Tailwind CSS and Shadcn UI.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **AI/LLM**: [Genkit](https://firebase.google.com/docs/genkit) + [Google Gemini 2.5](https://deepmind.google/technologies/gemini/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- A Google Gemini API Key (configured in `.env`)

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   ```bash
   # Create a .env file
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `Enter` | **Run** the current code snippet |
| `Space` | **Toggle Autoplay** (Play/Pause) |
| `R` | **Reset** the simulation |
| `→` (Right Arrow) | **Next Step** |
| `←` (Left Arrow) | **Previous Step** |

---

Built with ❤️ for the developer community. Elevate your understanding of the runtime today!
