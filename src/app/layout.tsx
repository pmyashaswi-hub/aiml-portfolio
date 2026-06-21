import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";export const metadata: Metadata = {
  title: "Yashaswi PM | AI & ML Student | Aspiring Machine Learning Engineer",
  description: "Professional portfolio of Yashaswi PM, an Artificial Intelligence & Machine Learning Student seeking internships. Experience in Python, Scikit-learn, TensorFlow, PyTorch, React, and Full-Stack development.",
  keywords: [
    "Yashaswi PM Portfolio",
    "AI Student Portfolio",
    "Machine Learning Intern",
    "AIML Student Portfolio",
    "Undergraduate AI Developer",
    "Full-Stack AI Enthusiast",
    "Python Developer Portfolio",
    "Deep Learning Projects"
  ],
  authors: [{ name: "Yashaswi PM" }],
  openGraph: {
    title: "Yashaswi PM - AI & ML Student Portfolio",
    description: "Undergraduate AIML Student portfolio showcasing AI, Machine Learning, Data Science, and Full-Stack projects.",
    type: "website",
  }
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-bg-light dark:bg-bg-dark text-foreground antialiased font-sans flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative min-h-screen flex flex-col grid-bg-pattern">
            {/* Ambient background glows */}
            <div className="radial-light bg-accent-cyan top-[-10%] left-[-10%]" />
            <div className="radial-light bg-accent-violet bottom-[20%] right-[-10%]" />
            <div className="relative z-10 flex flex-col flex-grow">
              {children}
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
