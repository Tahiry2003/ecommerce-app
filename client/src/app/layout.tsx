import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import Navbar from "./components/layout/Navbar"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Vente des vêtements de qualité",
  description: "E-commerce moderne avec Mobile Money",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full bg-primary text-text font-sans overflow-x-hidden">

        {/* 🔥 NAVBAR GLOBALE (VISIBLE PARTOUT) */}
        <Navbar />

        {/* Pages */}
        <main className="bg-primary">
          {children}
        </main>

      </body>
    </html>
  )
}