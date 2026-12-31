'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FiEdit3, FiList, FiZoomIn, FiZoomOut } from 'react-icons/fi'
import Logo from '@/components/Logo'
import QuickEdit from '@/components/invoice/QuickEdit'
import InvoiceForm from '@/components/invoice/InvoiceForm'
import InvoicePreview from '@/components/invoice/InvoicePreview'
import usePDF from '@/hooks/usePDF'
import useInvoiceStore from '@/store/invoiceStore'

// The invoice, scaled for the screen. Zooming never changes the PDF
function FittedPreview() {
  const box = useRef(null)
  const sheet = useRef(null)
  const [size, setSize] = useState({ page: 0.5, width: 0.5, height: 1123 })
  // 0 shows the whole page, each step is 20% bigger
  const [zoom, setZoom] = useState(2)
  const scale = Math.min(size.page * (1 + zoom * 0.2), size.width)
  const pill = 'grid w-8 h-8 place-items-center rounded-full text-base text-gray-700 hover:bg-gray-100 disabled:opacity-35 disabled:hover:bg-transparent'

  useEffect(() => {
    const fit = () => {
      const height = sheet.current.offsetHeight
      const width = Math.min((box.current.clientWidth - 16) / 794, 1)
      const page = Math.min(width, (box.current.clientHeight - 8) / height)
      setSize({ page, width, height })
    }
    const watch = new ResizeObserver(fit)
    watch.observe(box.current)
    watch.observe(sheet.current)
    return () => watch.disconnect()
  }, [])

  return (
    <div className="h-[75vh] lg:h-full min-h-0 flex flex-col gap-2">
      <div className="h-11 shrink-0 self-center flex justify-end" style={{ width: 794 * scale, marginRight: 6 }}>
        <div className="self-center flex gap-1 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
          <button type="button" aria-label="Zoom out" title="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)} className={pill}><FiZoomOut /></button>
          
          <button type="button" aria-label="Zoom in" title="Zoom in" disabled={scale >= size.width} onClick={() => setZoom(zoom + 1)} className={pill}><FiZoomIn /></button>
        </div>
      </div>
      <div ref={box} className="flex-1 min-h-0 flex justify-center items-start overflow-auto [scrollbar-gutter:stable]">
        <div className="shrink-0 overflow-hidden shadow-lg" style={{ width: 794 * scale, height: size.height * scale }}>
          <div ref={sheet} style={{ width: 794, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
            <InvoicePreview hints />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function InvoicePage() {
  const [editing, setEditing] = useState(true)
  const { downloadPDF } = usePDF()
  const { invoice, updateRoot } = useInvoiceStore()
  return (
    <div className="min-h-screen lg:h-dvh flex flex-col lg:overflow-hidden">
      {/* Full-size copy, kept off screen, so the PDF is always sharp. Must stay first. */}
      <div aria-hidden="true" style={{ position: 'fixed', left: -10000, top: 0, width: 794 }}>
        <InvoicePreview id="invoice-preview" />
      </div>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .step-in { animation: step-in .2s ease-out; }
          @keyframes step-in { from { opacity: 0; transform: translateY(6px); } }
        }
      `}</style>

      {/* Same height, width and logo size as the home page header */}
      <header className="shrink-0 bg-white border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-4 h-[72px] flex items-center justify-between gap-3">
          <Link href="/" aria-label="InvoiceApp home"><Logo size={40} /></Link>
          <button type="button" onClick={() => downloadPDF('invoice-preview', 'invoice.pdf')} className="rounded-lg bg-[#14634a] hover:bg-[#0e4d39] px-4 py-2.5 text-sm font-semibold text-white transition-colors">Download PDF</button>
        </div>
      </header>

      <main className="w-full max-w-[1600px] mx-auto flex-1 min-h-0 grid content-start lg:grid-cols-[auto_minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-1 gap-5 px-4 py-3">
        {/* Colours: a column beside the editor on wide screens, a row on small ones */}
        <div className="flex justify-center gap-3 rounded-xl border border-gray-200 bg-white p-2.5 shadow-sm lg:self-center lg:flex-col">
          {['#111111', '#14634a', '#2563eb', '#7c3aed', '#db2777', '#d97706'].map((c) => (
            <button key={c} type="button" aria-label={`Use colour ${c}`} aria-pressed={invoice.brandColor === c}
              onClick={() => updateRoot('brandColor', c)} style={{ background: c }}
              className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${invoice.brandColor === c ? 'ring-2 ring-offset-2 ring-gray-900' : ''}`} />
          ))}
        </div>
        <div className="min-h-0 flex flex-col gap-2">
          <div className="h-11 shrink-0 grid grid-cols-2 gap-1 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
            {[[true, 'Quick edit', FiEdit3], [false, 'All fields', FiList]].map(([value, label, Icon]) => (
              <button key={label} type="button" aria-pressed={editing === value} onClick={() => setEditing(value)}
                className={`flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors ${editing === value ? 'bg-[#14634a] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Icon />{label}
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