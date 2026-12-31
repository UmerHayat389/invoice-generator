'use client'
import { useEffect, useState } from 'react'
import useInvoiceStore from '@/store/invoiceStore'
import { currencies, getCurrencySymbol } from '@/utils/currencies'

const sections = ['Details', 'Your business', 'Client', 'Items', 'Tax & discount', 'Notes']
const input = 'w-full h-9 rounded-md border border-gray-300 bg-white px-2.5 text-sm text-gray-900 outline-none focus:border-[#14634a] focus:ring-2 focus:ring-[#14634a]/20'

function Field({ label, wide, options, area, value, onChange, ...rest }) {
  const props = { value: value ?? '', onChange: (e) => onChange(e.target.value), ...rest }
  return (
    <label className={`block text-xs font-medium text-gray-600 ${wide ? 'col-span-2' : ''}`}>
      <span className="block mb-1">{label}</span>
      {options ? (
        <select className={input} {...props}>
          {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
      ) : area ? <textarea rows={4} className={`${input} h-auto py-2`} {...props} />
        : <input className={input} {...props} />}
    </label>
  )
}

export default function InvoiceForm() {
  const { invoice, updateRoot, updateFrom, updateBillTo, updateLineItem, addLineItem, removeLineItem } = useInvoiceStore()
  const [step, setStep] = useState(0)
  const sym = getCurrencySymbol(invoice.currency)

  const pickLogo = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 2 * 1024 * 1024) return alert('Logo must be under 2MB')
    const reader = new FileReader()
    reader.onload = () => updateFrom('logo', reader.result)
    reader.readAsDataURL(file)
  }

  useEffect(() => {
    if (!invoice.date) updateRoot('date', new Date().toLocaleDateString('en-CA'))
  }, [invoice.date, updateRoot])

  const root = (key, label, extra) => <Field label={label} value={invoice[key]} onChange={(v) => updateRoot(key, v)} {...extra} />
  const num = (key, label) => <Field label={label} type="number" min="0" placeholder="0" value={invoice[key] || ''} onChange={(v) => updateRoot(key, parseFloat(v) || 0)} />
  const party = (data, update, keys) => keys.map(([key, label, wide]) => (
    <Field key={key} label={label} wide={wide} value={data[key]} onChange={(v) => update(key, v)} />
  ))
  const contact = [['name', 'Name', true], ['email', 'Email'], ['phone', 'Phone'], ['address', 'Address', true]]

  const panels = [
    <>
      <div className="col-span-2 flex items-center gap-3 rounded-lg border border-dashed border-gray-300 p-2.5">
        {invoice.from.logo
          ? <img src={invoice.from.logo} alt="Your logo" className="h-10 w-16 object-contain" />
          : <span className="h-10 w-16 rounded bg-gray-100 grid place-items-center text-xs text-gray-500">Logo</span>}
        <label className="cursor-pointer rounded-md bg-[#14634a] px-3 py-1.5 text-sm font-semibold text-white focus-within:ring-2 focus-within:ring-offset-2">
          {invoice.from.logo ? 'Change logo' : 'Upload logo'}
          <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={pickLogo} />
        </label>
        {invoice.from.logo
          ? <button type="button" onClick={() => updateFrom('logo', '')} className="text-sm text-red-600">Remove</button>
          : <span className="text-xs text-gray-500">Under 2MB</span>}
      </div>
      {root('invoiceNumber', 'Invoice number', { wide: true })}
      {root('date', 'Invoice date', { type: 'date' })}
      {root('dueDate', 'Due date', { type: 'date' })}
      {root('currency', 'Currency', { options: currencies.map((c) => [c.code, `${c.code} (${c.symbol})`]) })}
    </>,
    party(invoice.from, updateFrom, [...contact, ['businessNo', 'Business / tax number', true]]),
    party(invoice.billTo, updateBillTo, [...contact, ['mobile', 'Mobile'], ['fax', 'Fax']]),
    <div className="col-span-2 space-y-3">
      {invoice.lineItems.map((item, i) => (
        <div key={i} className="rounded-lg border border-gray-200 p-2.5 space-y-2">
          <div className="flex gap-2">
            <input aria-label={`Item ${i + 1} description`} placeholder="What did you sell or do?" className={input}
              value={item.description} onChange={(e) => updateLineItem(i, 'description', e.target.value)} />
            <button type="button" aria-label={`Remove item ${i + 1}`} onClick={() => removeLineItem(i)}
              className="w-9 h-9 shrink-0 rounded-md text-gray-500 hover:bg-red-50 hover:text-red-600">✕</button>
          </div>
          <div className="grid grid-cols-3 gap-2 items-end">
            {[['quantity', 'Quantity'], ['rate', `Price (${sym})`]].map(([key, label]) => (
              <Field key={key} label={label} type="number" min="0" value={item[key] || ''}
                onChange={(v) => updateLineItem(i, key, parseFloat(v) || 0)} />
            ))}
            <p className="h-9 flex items-center justify-end text-sm font-semibold">{sym}{((item.rate || 0) * (item.quantity || 0)).toFixed(2)}</p>
          </div>
        </div>
      ))}
      <button type="button" onClick={addLineItem} className="w-full h-9 rounded-md border border-dashed border-[#14634a] text-sm font-semibold text-[#14634a] hover:bg-[#14634a]/5">+ Add item</button>
    </div>,
    <>
      {num('taxRate', 'Tax (%)')}
      {num('shipping', `Shipping (${sym})`)}
      {num('discount', 'Discount')}
      {root('discountType', 'Discount type', { options: [['percent', 'Percent (%)'], ['fixed', `Amount (${sym})`]] })}
    </>,
    <>
      {root('notes', 'Notes for your client', { wide: true, area: true, placeholder: 'Thank you for your business!' })}
      {root('terms', 'Payment terms', { wide: true, area: true, placeholder: 'Payment due within 30 days.' })}
    </>,
  ]

  return (
    <div className="h-full min-h-0 flex flex-col sm:flex-row bg-white border border-gray-200 rounded-xl overflow-hidden">
      <nav className="flex sm:flex-col shrink-0 overflow-auto sm:w-36 gap-1 p-2 bg-gray-50 border-b sm:border-b-0 sm:border-r border-gray-200">
        {sections.map((name, i) => (
          <button key={name} type="button" onClick={() => setStep(i)} aria-current={i === step}
            className={`shrink-0 whitespace-nowrap text-left rounded-md px-3 py-2 text-sm font-medium ${i === step ? 'bg-[#14634a] text-white' : 'text-gray-700 hover:bg-gray-200'}`}>
            {name}
          </button>
        ))}
      </nav>
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex-1 min-h-0 overflow-y-auto p-4">
          <h2 className="mb-3 text-base font-semibold">{sections[step]}</h2>
          <div key={step} className="step-in grid grid-cols-2 gap-3 content-start">{panels[step]}</div>
        </div>
        {step < sections.length - 1 && (
          <button type="button" onClick={() => setStep(step + 1)} className="shrink-0 border-t border-gray-200 px-4 py-2.5 text-right text-sm font-semibold text-[#14634a]">
            Next: {sections[step + 1]} →
          </button>
        )}
      </div>
    </div>
  )
}
