'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi'
import Logo from './Logo'

// Change this number to make the navbar logo bigger or smaller
const LOGO_SIZE = 40

const links = [
  ['Features', '/#features'],
  ['How it works', '/#steps'],
  ['Invoice guide', '/#guide'],
  ['FAQ', '/#faq'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-5 h-[72px] flex items-center justify-between gap-6">
        <Link href="/" aria-label="InvoiceApp home"><Logo size={LOGO_SIZE} /></Link>

        <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-gray-600">
          {links.map(([name, href]) => (
            <Link key={name} href={href} className="py-1 border-b-2 border-transparent hover:border-[#f2b84b] hover:text-[#102a24] transition-colors">
              {name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/invoice" className="inline-flex items-center gap-2 rounded-lg bg-[#14634a] hover:bg-[#0e4d39] text-white text-sm font-semibold px-4 py-2.5 transition-colors">
            Create invoice <FiArrowRight />
          </Link>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-2xl text-[#102a24]" aria-label="Menu" aria-expanded={open}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-gray-200 px-5 py-2">
          {links.map(([name, href]) => (
            <Link key={name} href={href} onClick={() => setOpen(false)} className="block py-3 font-medium text-gray-700">
              {name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
