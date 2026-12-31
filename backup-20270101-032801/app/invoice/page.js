'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Logo from '@/components/Logo'
import QuickEdit from '@/components/invoice/QuickEdit'
import InvoiceForm from '@/components/invoice/InvoiceForm'
import InvoicePreview from '@/components/invoice/InvoicePreview'
import usePDF from '@/hooks/usePDF'
import useInvoiceStore from '@/store/invoiceStore'

// Shows the whole invoice, shrunk to fit the space
function FittedPreview() {
  const box = useRef(null)
  const sheet = useRef(null)
  const [size, setSize] = useState({ scale: 0.5, height: 842 })

  const { invoice, updateRoot } = useInvoiceStore()

  useEffect(() => {
    const fit = () => {
      const height = sheet.current.offsetHeight
      const scale = Math.min((box.current.clientWidth - 16) / 794, (box.current.clientHeight - 8) / height, 1)
      setSize({ scale, height })
    }
    const watch = new ResizeObserver(fit)
    watch.observe(box.current)
    watch.observe(sheet.current)
    return () => watch.disconnect()
  }, [])

  return (
    <div className="h-[75vh] lg:h-full min-h-0 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 text-sm">
        <div className="flex items-center gap-1.5">
          <span className="sr-only">Colour</span>
          {['#111111', '#14634a', '#2563eb', '#7c3aed', '#db2777', '#d97706'].map((c) => (
            <button key={c} type="button" aria-label={`Use colour ${c}`} aria-pressed={invoice.brandColor === c}
              onClick={() => updateRoot('brandColor', c)} style={{ background: c }}
              className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${invoice.brandColor === c ? 'ring-2 ring-offset-2 ring-gray-900' : ''}`} />
          ))}
        </div>
      </div>
      <div ref={box} className="flex-1 min-h-0 flex justify-center items-start overflow-hidden">
        <div className="shrink-0 shadow-lg" style={{ width: 794 * size.scale, height: size.height * size.scale }}>
          <div ref={sheet} style={{ width: 794, transform: `scale(${size.scale})`, transformOrigin: 'top left' }}>
            <InvoicePreview fit />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function InvoicePage() {
  const [editing, setEditing] = useState(true)
  const { downloadPDF } = usePDF()
  return (
    <div className="min-h-screen lg:h-dvh flex flex-col lg:overflow-hidden">
      {/* Full-size copy, kept off screen, so the PDF is always sharp. Must stay first. */}
      <div aria-hidden="true" style={{ position: 'fixed', left: -10000, top: 0, width: 794 }}>
        <InvoicePreview />
      </div>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .step-in { animation: step-in .2s ease-out; }
          @keyframes step-in { from { opacity: 0; transform: translateY(6px); } }
        }
      `}</style>

      {/* Same height, width and logo size as the home page header */}
      <header className="shrink-0 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-5 h-[72px] flex items-center justify-between gap-3">
          <Link href="/" aria-label="InvoiceApp home"><Logo size={40} /></Link>
          <button type="button" onClick={() => downloadPDF('invoice-preview', 'invoice.pdf')} className="rounded-lg bg-[#14634a] hover:bg-[#0e4d39] px-4 py-2.5 text-sm font-semibold text-white transition-colors">Download PDF</button>
        </div>
      </header>

      <main className="w-full max-w-6xl mx-auto flex-1 min-h-0 grid lg:grid-cols-2 lg:grid-rows-1 gap-4 px-5 py-2">
        <div className="min-h-0 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-gray-300 bg-white p-1">
            {[[true, 'Quick edit'], [false, 'All fields']].map(([value, label]) => (
              <button key={label} type="button" aria-pressed={editing === value} onClick={() => setEditing(value)}
                className={`rounded-md py-1 text-sm font-semibold ${editing === value ? 'bg-[#14634a] text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="flex-1 min-h-0">
            {editing ? (
              <div className="step-in h-full min-h-[560px] lg:min-h-0"><QuickEdit /></div>
            ) : <InvoiceForm />}
          </div>
        </div>
        <FittedPreview />
      </main>
    </div>
  )
}
