import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CodeFlow Visualizer - Interactive Runtime & Event Loop Simulator',
  description: 'A beautiful, interactive code execution visualizer. Explore the JavaScript event loop, Python async, Go goroutines, and more with real-time AI explanations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
