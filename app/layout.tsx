import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Miquel Fontana Vicente | Desarrollador de Aplicaciones Multiplataforma',
  description:
    'Portfolio de Miquel Fontana Vicente - Desarrollador de Aplicaciones Multiplataforma especializado en React, Node.js, Python, C# y SQL. Estudiante de 2o de DAM con experiencia profesional en Anuart SL.',
  keywords: [
    'Miquel Fontana Vicente',
    'Desarrollador Aplicaciones Multiplataforma',
    'DAM Developer',
    'React',
    'Node.js',
    'Python',
    'C#',
    'WordPress',
    'Portfolio',
  ],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport = {
  themeColor: '#0f172a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
