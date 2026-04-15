import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const mono = GeistMono

export const metadata: Metadata = {
  title: 'Ai agent landing page',
  description: 'Automate complex workflows, make data-driven decisions, and solve challenging problems effortlessly with our agentic AI platform. Empower your business with intelligent automation and streamlined processes designed for modern enterprises.',
  generator: 'v0.app',
}

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Btn from "@/components/btn-download"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="antialiased font-sans">
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex flex-col">
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          {/* <div className="fixed bottom-4 right-4 z-50">
            <Btn url="https://themewagon.com/themes/agent-ai/" label="Download Template" />
          </div> */}
          <Footer />
        </div>
      </body>
    </html>
  )
}
