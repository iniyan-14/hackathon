import Sidebar from "@/components/Sidebar"
import "./globals.css"
import type { Metadata } from "next"
import ClientWrapper from "../components/ClientWrapper"

export const metadata: Metadata = {
  title: "AlgoLens - AI Code Intelligence Matrix",
  description: "Independent performance auditing and logic simplification node.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-blue-500/30">
        <div className="flex h-screen bg-black/60 backdrop-blur-3xl overflow-hidden relative">
          
          {/* Animated Background Gradients & Glows */}
          <div className="fixed inset-0 pointer-events-none -z-10">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-br from-purple-900/20 via-black to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-tr from-blue-900/20 via-black to-transparent" />
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[180px] rounded-full animate-pulse-slow" />
          </div>

          <Sidebar />

          <main className="flex-1 relative z-10 p-6 overflow-y-auto overflow-x-hidden custom-scrollbar">
             <ClientWrapper>
                {children}
             </ClientWrapper>
          </main>
        </div>
      </body>
    </html>
  )
}
