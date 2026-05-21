import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinanceFlow",
  description: "Persönlicher Finanz- und Portfolio-Tracker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex bg-gray-50 dark:bg-slate-900 transition-colors">
        <ThemeProvider>
          <Sidebar />
          <main className="flex-1 p-8 overflow-auto">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
