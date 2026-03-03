# CodeFlow Visualizer v2.0 🚀

**CodeFlow Visualizer** is a high-performance, interactive programming runtime simulator designed to help developers visualize exactly how code executes across different languages. Now powered by **Gemini 2.5**, it features a fully interactive "Teacher Mode", hypothetical "What If?" analysis, and deep architectural insights.

## ✨ Advanced Features

### 🎙️ AI "Teacher Mode" (Narration)
- **High-Quality TTS**: Uses Genkit's Text-to-Speech to have an expert female teacher narrate the execution flow.
- **Synchronized Playback**: The simulator automatically waits for the teacher to finish explaining a step before moving to the next.
- **On-Demand Narration**: Click the speaker icon in the AI explanation panel to hear a specific step narrated during manual study.

### 🧪 AI "What If?" Analysis
- **Hypothetical Simulation**: Ask "What happens if I change line 4 to a Promise?" or "What if this was a recursive call?".
- **Immediate Feedback**: AI simulates the resulting trace and explains the behavioral shift without you needing to modify your actual code.
- **Side-by-Side Logic**: Understand the impact of architectural decisions (sync vs async, heap vs stack) instantly.

### ⏳ Time-Travel Debugging
- **Timeline Seek**: Click anywhere on the progress bar to instantly jump the entire runtime state (Variables, Stack, Queues, Heap) back or forward.
- **Instant Cache**: Local state management ensures zero latency when jumping between steps.

### 🧬 Architectural Visualizations
- **Recursive Flame Graphs**: Visualize deep stack recursion patterns (like Fibonacci) with real-time heat maps.
- **Memory Heap Mapping**: Track `new`/`delete` operations in C++ or Object allocation in Java in a live 64-block memory grid.
- **Network I/O Simulator**: Watch `fetch` requests leave the event loop, travel to a mock server, and return as async callbacks.

### 🧠 Intelligent Analysis
- **Batch Step Explanations**: Generates explanations for the entire trace in a single AI request to eliminate per-step latency.
- **Full Code Analysis**: Deep-dive into the architectural logic of your entire snippet with a dedicated "AI Runtime Analysis" modal.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **AI/LLM**: [Genkit](https://firebase.google.com/docs/genkit) + [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/)
- **Audio**: [Genkit TTS](https://firebase.google.com/docs/genkit) + `wav` (PCM to WAV conversion)
- **Icons**: [Lucide React](https://lucide.dev/)

## ⌨️ Keyboard Mastery

| Key | Action |
| :--- | :--- |
| `Enter` | **Run** the current code snippet |
| `Space` | **Toggle Autoplay** (Play/Pause) |
| `R` | **Reset** the simulation |
| `→` (Right Arrow) | **Next Step** |
| `←` (Left Arrow) | **Previous Step** |

## 🚀 Getting Started

1. Clone the repository.
2. Install dependencies: `npm install`
3. Set `GOOGLE_GENAI_API_KEY` in your `.env` file.
4. Run `npm run dev` and navigate to `localhost:3000`.

---

Built with ❤️ for the developer community. Elevate your understanding of the machine today.
