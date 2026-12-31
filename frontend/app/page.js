'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FiArrowRight, FiCheck, FiDownload, FiDroplet, FiGlobe, FiPlus } from 'react-icons/fi'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const colors = ['#14634a', '#2554c7', '#8a2f5b', '#b45309', '#111111']
const samples = {
  Freelancer: [['Website design', 600], ['App screens', 450], ['Hosting setup', 80]],
  Agency: [['Brand strategy', 1200], ['Ad creatives', 700], ['Monthly management', 500]],
  Shop: [['Office chairs x4', 320], ['Desk lamps x6', 90], ['Delivery', 25]],
  Consultant: [['Discovery workshop', 400], ['Technical audit', 650], ['Follow-up call', 100]],
}
const features = [
  { Icon: FiDroplet, title: 'Looks like your business', text: 'Add your logo and pick a brand colour. The preview changes as you choose.', visual: ['Logo added', 'Brand colour chosen', 'Preview updated'] },
  { Icon: FiCheck, title: 'Totals are done for you', text: 'Enter quantity and rate. Tax, discount and shipping are added up as you type.', visual: ['Subtotal  $500.00', 'Tax 10%  $50.00', 'Total  $550.00'] },
  { Icon: FiGlobe, title: 'Bill in your client’s currency', text: 'Choose the currency for each invoice, then download it as a PDF.', visual: ['USD  $', 'EUR  €', 'PKR  ₨'] },
]
const checklist = ['The word “Invoice” and a unique number', 'Your name, address and contact details', 'Your client’s name and address', 'Issue date and due date', 'Each item with quantity and rate', 'Tax, discount, total and payment terms']
const faqs = [
  ['Is it free?', 'Yes. You can create an invoice and download it for free.'],
  ['Do I need an account?', 'Not to create and download an invoice.'],
  ['Can I use my own logo?', 'Yes. Upload an image under 2MB.'],
  ['Which due date should I use?', 'Use the one you agreed with your client. 7, 14 and 30 days are common.'],
]

const wrap = 'max-w-6xl mx-auto px-5'
const title = 'text-3xl sm:text-4xl font-bold'
const gold = 'inline-flex items-center gap-2 rounded-lg bg-[#f2b84b] text-[#102a24] font-semibold px-6 py-3 transition hover:-translate-y-0.5 hover:brightness-105'

function Sheet({ items, color }) {
  const total = items.reduce((sum, [, price]) => sum + price, 0)
  return (
    <div className="bg-white text-[#102a24] rounded-lg shadow-2xl p-6 sm:p-9 border-t-8 transition-colors" style={{ borderColor: color }}>
      <div className="flex justify-between items-baseline">
        <p className="font-display text-3xl font-bold" style={{ color }}>Invoice</p>
        <p className="text-sm text-gray-500">Sample</p>
      </div>
      <div className="mt-6 text-sm">
        {items.map(([name, price]) => (
          <div key={name} className="flex justify-between py-3 border-b border-gray-200">
            <span>{name}</span><span className="tabular-nums">${price.toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-between text-2xl font-bold">
        <span>Total</span><span style={{ color }}>${total.toFixed(2)}</span>
      </div>
    </div>
  )
}

export default function Home() {
  const [color, setColor] = useState(colors[0])
  const [type, setType] = useState('Freelancer')

  return (
    <main className="bg-white text-[#102a24]">
      <style>{`
        @keyframes rise { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: none } }
        @media (prefers-reduced-motion: no-preference) { .rise { animation: rise .7s ease-out both } }
      `}</style>
      <Header />

      <section className="bg-[#102a24] text-white">
        <div className={`${wrap} py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center`}>
          <div className="rise">
            <h1 className="text-5xl sm:text-6xl font-bold leading-[1.05]">Finish the work. Send the bill.</h1>
            <p className="mt-6 text-lg text-white/80 max-w-md">A free invoice maker for freelancers and small businesses. See your invoice while you write it.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/invoice" className={gold}>Create an invoice <FiArrowRight /></Link>
              <a href="#product" className="font-semibold underline underline-offset-4">See how it looks</a>
            </div>
            <div className="mt-10 flex items-center gap-3">
              <span className="text-sm text-white/70">Try a colour</span>
              {colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} aria-label={`Use colour ${c}`} aria-pressed={c === color}
                  className={`w-7 h-7 rounded-full border-2 transition hover:scale-110 ${c === color ? 'border-white' : 'border-white/20'}`}
                  style={{ background: c }} />
              ))}
            </div>
          </div>
          <div className="rise" style={{ animationDelay: '.15s' }}>
            <Sheet items={samples.Freelancer} color={color} />
          </div>
        </div>
      </section>

      <div className="border-b border-gray-200">
        <ul className={`${wrap} py-6 flex flex-wrap justify-between gap-4 font-semibold`}>
          {[[FiDownload, 'Free PDF download'], [FiGlobe, 'Multiple currencies'], [FiDroplet, 'Your logo and colours']].map(([Icon, text]) => (
            <li key={text} className="flex items-center gap-2"><Icon className="text-[#14634a]" />{text}</li>
          ))}
        </ul>
      </div>

      <section style={{ scrollMarginTop: 72 }} id="product" className={`${wrap} py-24`}>
        <h2 className={title}>Write on the left, check on the right</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-6 bg-[#eef2f0] rounded-2xl p-5 sm:p-10">
          <div className="bg-white rounded-lg p-6 space-y-4">
            {['Your business', 'Client name', 'Item description', 'Rate and quantity'].map((label) => (
              <div key={label}>
                <p className="text-sm font-medium mb-1">{label}</p>
                <div className="h-10 rounded-md border border-gray-300" />
              </div>
            ))}
          </div>
          <Sheet items={samples.Agency} color={color} />
        </div>
      </section>

      <section style={{ scrollMarginTop: 72 }} id="features" className="bg-[#eef2f0] py-24">
        <div className={`${wrap} space-y-16`}>
          {features.map(({ Icon, title: name, text, visual }, i) => (
            <div key={name} className="grid md:grid-cols-2 gap-10 items-center">
              <div className={i % 2 ? 'md:order-2' : ''}>
                <Icon className="text-3xl text-[#14634a]" />
                <h3 className="mt-4 text-2xl font-bold">{name}</h3>
                <p className="mt-3 text-gray-600 max-w-md">{text}</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                {visual.map((row) => <p key={row} className="py-3 border-b last:border-0 border-gray-100 whitespace-pre font-medium">{row}</p>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ scrollMarginTop: 72 }} id="steps" className={`${wrap} py-24`}>
        <h2 className={title}>Three steps to your invoice</h2>
        <ol className="mt-10 grid md:grid-cols-3 gap-8">
          {['Add your details', 'List your work', 'Download the PDF'].map((step, i) => (
            <li key={step} className="border-t-4 border-[#14634a] pt-5">
              <span className="text-[#14634a] font-bold">Step {i + 1}</span>
              <p className="mt-2 text-xl font-semibold">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#102a24] text-white py-24">
        <div className={`${wrap} grid lg:grid-cols-2 gap-12 items-center`}>
          <div>
            <h2 className={title}>Made for the way you work</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {Object.keys(samples).map((name) => (
                <button key={name} onClick={() => setType(name)} aria-pressed={name === type}
                  className={`px-5 py-2 rounded-full border font-semibold transition ${name === type ? 'bg-[#f2b84b] border-[#f2b84b] text-[#102a24]' : 'border-white/30'}`}>
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div key={type} className="rise"><Sheet items={samples[type]} color={color} /></div>
        </div>
      </section>

      <section style={{ scrollMarginTop: 72 }} id="guide" className={`${wrap} py-24`}>
        <h2 className={title}>What every invoice should include</h2>
        <ul className="mt-10 grid sm:grid-cols-2 gap-x-10">
          {checklist.map((item) => (
            <li key={item} className="flex items-center gap-3 py-4 border-b border-gray-200"><FiCheck className="text-[#14634a] shrink-0" />{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gray-500">Rules differ by country, so check what applies to you.</p>
      </section>

      <section style={{ scrollMarginTop: 72 }} id="faq" className="bg-[#eef2f0] py-24">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className={title}>Questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group bg-white rounded-lg p-5">
                <summary className="flex justify-between items-center cursor-pointer list-none font-semibold">
                  {q}<FiPlus className="transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-gray-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 text-center">
        <h2 className={title}>Ready to get paid?</h2>
        <Link href="/invoice" className={`${gold} mt-8`}>Create an invoice <FiArrowRight /></Link>
      </section>

      <Footer />
    </main>
  )
}
