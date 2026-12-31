'use client'
import { useRef } from 'react'
import useInvoiceStore from '@/store/invoiceStore'

export default function LogoUpload() {
  const { invoice, updateFrom } = useInvoiceStore()
  const ref = useRef()

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      alert('Logo must be under 2MB')
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => updateFrom('logo', ev.target.result)
    reader.readAsDataURL(file)
  }

  const removeLogo = (e) => {
    e.stopPropagation()
    updateFrom('logo', '')
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        onClick={() => ref.current.click()}
        className="relative w-24 h-24 border-2 border-dashed border-gray-200 rounded-xl
          flex flex-col items-center justify-center cursor-pointer
          hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 group"
      >
        {invoice.from.logo ? (
          <>
            <img
              src={invoice.from.logo}
              alt="Logo"
              className="w-full h-full object-contain rounded-xl p-1"
            />
            <button
              onClick={removeLogo}
              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white
                rounded-full text-xs flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
          </>
        ) : (
          <>
            <svg className="w-8 h-8 text-gray-300 group-hover:text-blue-400 transition-colors"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400 mt-1 group-hover:text-blue-500">Logo</span>
          </>
        )}
      </div>
      <span className="text-xs text-gray-400">Click to upload</span>
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  )
}