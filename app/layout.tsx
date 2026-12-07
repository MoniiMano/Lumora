import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "./components/providers/ClientProviders";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumora - Premium Workflow Automation Platform",
  description: "Build powerful automated workflows with an intuitive visual interface. Connect your apps, automate tasks, and streamline your business processes.",
  keywords: ["workflow automation", "no-code", "integration platform", "business automation", "process automation", "lumora"],
  authors: [{ name: "Lumora" }],
  openGraph: {
    title: "Lumora - Premium Workflow Automation Platform",
    description: "Build powerful automated workflows with an intuitive visual interface.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased light`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
