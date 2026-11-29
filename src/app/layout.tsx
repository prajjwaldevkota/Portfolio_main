import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const title = "Prajjwal Devkota — IT Support & Cybersecurity"
const description = "Toronto IT support analyst Prajjwal Devkota shares his work in identity management, endpoint security, and automation, alongside personal projects including TCF Writing."

export const metadata: Metadata = {
  title,
  description,
  keywords: ["IT support", "Cybersecurity", "Endpoint security", "Identity management", "PowerShell", "Toronto"],
  authors: [{ name: "Prajjwal Devkota" }],
  creator: "Prajjwal Devkota",
  publisher: "Prajjwal Devkota",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://devkotaprajjwal.com.np"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devkotaprajjwal.com.np",
    title,
    description,
    siteName: "Prajjwal Devkota Portfolio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.svg" />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
