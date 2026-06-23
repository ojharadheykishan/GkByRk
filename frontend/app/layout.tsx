import './globals.css';
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { Navbar } from '../components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'GKByRK - Premium Exam Preparation Platform',
  description: 'A modern educational platform for competitive exams with notes, quizzes, videos, PDFs, and AI-powered learning.',
  openGraph: {
    title: 'GKByRK',
    description: 'Premium exam preparation platform for Rajasthan, UPSC, SSC, Railway, and government exams.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans bg-slate-950 text-slate-100`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
