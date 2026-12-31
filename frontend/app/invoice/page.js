'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Logo from '@/components/Logo'
import InvoiceForm from '@/components/invoice/InvoiceForm'
import InvoicePreview from '@/components/invoice/InvoicePreview'
import DownloadButton from '@/components/invoice/DownloadButton'

// Shows the whole invoice, shrunk to fit the space
function FittedPreview() {
  const box = useRef(null)
  const sheet = useRef(null)
  const [size, setSize] = useState({ scale: 0.5, height: 842 })

  useEffect(() => {
    const fit = () => {
      const height = sheet.current.offsetHeight
      const scale = Math.min(box.current.clientWidth / 794, box.current.clientHeight / height, 1)
      setSize({ scale, height })
    }
    const watch = new ResizeObserver(fit)
    watch.observe(box.current)
    watch.observe(sheet.current)
    return () => watch.disconnect()
  }, [])

  return (
    <div ref={box} className="h-[75vh] lg:h-full min-h-0 flex justify-center overflow-hidden">
      <div style={{ width: 794 * size.scale, height: size.height * size.scale }}>
        <div ref={sheet} style={{ width: 794, transform: `scale(${size.scale})`, transformOrigin: 'top left' }}>
          <InvoicePreview />
        </div>
      </div>
    </div>
  )
}

export default function InvoicePage() {
  return (
    <div className="min-h-screen lg:h-dvh flex flex-col lg:overflow-hidden">
      <style>{`
        .compact .card { border: 0; border-radius: 0; padding: 14px 16px; }
        .compact .card h2 { display: none; }
        .compact .card h2 + *, .compact .card > div:first-child:has(h2) { margin: 0; }
        .compact input:not([type=color]), .compact select { padding-top: 6px; padding-bottom: 6px; }
        .compact label { margin-bottom: 2px; }
        @media (min-width: 640px) {
          .compact .card .space-y-3:not(.max-w-sm):not(.flex-1) { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
          .compact .card .space-y-3:not(.max-w-sm):not(.flex-1) > * { margin: 0; }
        }
      `}</style>

      {/* Full-size copy, kept off screen, so the PDF is always sharp. Must stay first. */}
      <div aria-hidden="true" style={{ position: 'fixed', left: -10000, top: 0, width: 794 }}>
        <InvoicePreview />
      </div>

      <header className="shrink-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" aria-label="Home"><Logo size={32} /></Link>
        <div className="w-full sm:w-[380px]"><DownloadButton /></div>
      </header>

      <main className="flex-1 min-h-0 grid lg:grid-cols-2 lg:grid-rows-1 gap-4 p-3 sm:p-4">
        <div className="min-h-0"><InvoiceForm /></div>
        <FittedPreview />
      </main>
    </div>
  )
}
