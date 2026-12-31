import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import Logo from './Logo'

const columns = [
  ['Product', [['Create invoice', '/invoice'], ['Features', '/#features'], ['How it works', '/#steps']]],
  ['Help', [['Invoice guide', '/#guide'], ['FAQ', '/#faq']]],
]

export default function Footer() {
  return (
    <footer className="bg-[#102a24] text-white/70">
      <div className="max-w-6xl mx-auto px-5 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1.5fr]">
          <div>
            <Logo size={40} light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">A free invoice maker for freelancers and small businesses.</p>
          </div>
          {columns.map(([title, links]) => (
            <nav key={title}>
              <p className="font-semibold text-white">{title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {links.map(([name, href]) => (
                  <li key={name}><Link href={href} className="hover:text-[#f2b84b] transition-colors">{name}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="font-semibold text-white">Ready to bill?</p>
            <Link href="/invoice" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#f2b84b] text-[#102a24] text-sm font-semibold px-5 py-3 hover:brightness-105">
              Create invoice <FiArrowRight />
            </Link>
          </div>
        </div>
        <p className="mt-14 border-t border-white/15 pt-6 text-sm">© {new Date().getFullYear()} InvoiceApp. All rights reserved.</p>
      </div>
    </footer>
  )
}
