'use client'
import { useEffect, useRef, useState } from 'react'
import useInvoiceStore from '@/store/invoiceStore'
import InvoicePreview from '@/components/invoice/InvoicePreview'

// The invoice itself, with every value clickable
export default function QuickEdit() {
  const { invoice, updateRoot } = useInvoiceStore()
  const box = useRef(null)
  const [zoom, setZoom] = useState(0.7)

  useEffect(() => {
    if (!invoice.date) updateRoot('date', new Date().toLocaleDateString('en-CA'))
  }, [invoice.date, updateRoot])

  // Fit the page to the panel width, but never so small that it is hard to tap
  useEffect(() => {
    const watch = new ResizeObserver(() => setZoom(Math.max(0.55, Math.min((box.current.clientWidth - 2) / 794, 1))))
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [])

  return (
    <div ref={box} className="h-full min-h-0 overflow-auto lg:overflow-x-hidden [scrollbar-gutter:stable]">
      <div style={{ width: 794, zoom }}>
        <InvoicePreview editable />
      </div>
    </div>
  )
}
