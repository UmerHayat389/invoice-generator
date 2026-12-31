import { Toaster } from 'react-hot-toast'
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google'
import './globals.css'

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head' })
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body' })

export const metadata = {
  title: 'InvoiceApp - Free Professional Invoice Generator',
  description: 'Create beautiful professional invoices in seconds. Download PDF free. No signup required.',
  keywords: 'invoice generator, free invoice, pdf invoice, online invoice maker',
  openGraph: {
    title: 'InvoiceApp - Free Invoice Generator',
    description: 'Create professional invoices instantly and download as PDF.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#102a24',
              color: '#f9fafb',
              fontSize: '14px',
              borderRadius: '12px',
              padding: '12px 16px',
            },
            success: {
              iconTheme: { primary: '#10b981', secondary: '#f9fafb' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#f9fafb' },
            },
          }}
        />
        {children}
      </body>
    </html>
  )
}