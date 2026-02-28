# **App Name**: JS EventFlow

## Core Features:

- Code Editor: An interactive code editor allowing users to paste JavaScript snippets for visualization.
- Execution Simulation Engine: Parses and simulates the step-by-step execution of JavaScript code, tracking the state of the call stack, Web APIs, and queues.
- Animated Visualizations: Renders real-time, animated displays of the call stack, Web APIs, task queue, microtask queue, and event loop.
- Step-by-Step Navigation: Provides 'Next' and 'Previous' controls to advance or rewind code execution line by line, updating all visualizations.
- Live Console Output: Displays `console.log` output as it would appear during actual JavaScript execution.
- AI-Powered Explanation Tool: Provides context-aware, natural language explanations of JavaScript runtime concepts as they occur during each step of the visualization, using a generative AI model.

## Style Guidelines:

- Dark Color Scheme: A technical and focused aesthetic using a dark background (#16191D). Primary interactions and highlights utilize a clear, vibrant blue (#5E9AFF), informed by the app's focus on structured data flow and clarity. The accent color, a vivid purple (#7F75F0), analogous to the primary blue, is used for subtle indicators and to draw attention to important elements, avoiding teal to maintain a fresh yet professional palette.
- Dynamic Theme Switching: Users can seamlessly switch between dark and light modes, or set to system preference, with the palette intelligently adapting while retaining core hue principles.
- UI elements and labels: 'Inter' (sans-serif), for a modern, objective, and highly legible appearance across all user interface components. Code snippets and editor: 'Source Code Pro' (monospace), specifically chosen for its readability and precision when displaying code.
- Minimalist and outline-based icons for all interactive elements and visualization components. Icons should be clear and descriptive, maintaining the modern, professional feel established by the color scheme.
- Multi-panel, dashboard-style layout, optimizing for simultaneous display of code editor, call stack, event loop, and various queues. The layout should be responsive and adaptive, ensuring a consistent user experience across different screen sizes. A sticky footer contains execution controls.
- Smooth and informative animations for the movement of items within and between the call stack, Web APIs, task queue, and microtask queue. Visual cues should clearly indicate the active line of code and the state changes in real-time.