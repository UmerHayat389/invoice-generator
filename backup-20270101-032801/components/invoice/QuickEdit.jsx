'use client'
import { useEffect } from 'react'
import useInvoiceStore from '@/store/invoiceStore'
import { getCurrencySymbol } from '@/utils/currencies'

const box = 'w-full min-w-0 h-6 rounded bg-gray-100 px-2 text-[13px] text-gray-900 outline-none border border-transparent hover:border-gray-300 focus:bg-white focus:border-[#14634a]'

function Box({ label, className = '', onChange, placeholder = label, ...props }) {
  return <input aria-label={label} placeholder={placeholder} className={`${box} ${className}`} onChange={(e) => onChange(e.target.value)} {...props} />
}

// One-screen editor laid out like an invoice
export default function QuickEdit() {
  const { invoice, updateRoot, updateFrom, updateBillTo, updateLineItem, addLineItem, removeLineItem } = useInvoiceStore()
  const sym = getCurrencySymbol(invoice.currency)
  const amount = (n) => `${sym}${(n || 0).toFixed(2)}`
  const toNumber = (v) => parseFloat(v) || 0

  useEffect(() => {
    if (!invoice.date) updateRoot('date', new Date().toLocaleDateString('en-CA'))
  }, [invoice.date, updateRoot])

  const pickLogo = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 2 * 1024 * 1024) return alert('Logo must be under 2MB')
    const reader = new FileReader()
    reader.onload = () => updateFrom('logo', reader.result)
    reader.readAsDataURL(file)
  }

  const field = (data, update) => ([key, label, className = '']) => (
    <Box key={key} label={label} className={className} value={data[key] || ''} onChange={(v) => update(key, v)} />
  )
  const total = (label, value) => (
    <div className="flex justify-between text-[13px]"><span className="text-gray-600">{label}</span><span>{value}</span></div>
  )

  return (
    <div className="h-full min-h-0 flex flex-col gap-1 overflow-y-auto rounded-xl border border-gray-200 bg-white px-3 pt-1 pb-0.5" style={{ borderTop: `5px solid ${invoice.brandColor}` }}>
      <div className="shrink-0 flex gap-3">
        <label className="w-16 shrink-0 cursor-pointer grid place-items-center overflow-hidden rounded border border-dashed border-gray-300 text-center text-xs font-semibold text-gray-600 focus-within:ring-2">
          {invoice.from.logo ? <img src={invoice.from.logo} alt="Change logo" className="max-h-full max-w-full object-contain" /> : '+ Logo'}
          <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={pickLogo} />
        </label>
        <div className="flex-1 min-w-0 grid grid-cols-2 gap-1 content-end">
          {[['name', 'Your business name', 'col-span-2 font-semibold'], ['email', 'Email'], ['phone', 'Phone'], ['address', 'Address'], ['businessNo', 'Tax number']].map(([key, label, c]) => (
            <div key={key} className={c ? 'col-span-2' : ''}><Box label={label} value={invoice.from[key] || ''} onChange={(v) => updateFrom(key, v)} /></div>
          ))}
        </div>
        <div className="w-40 shrink-0 space-y-1">
          <p className="text-right text-xl font-bold leading-6" style={{ color: invoice.brandColor }}>Invoice</p>
          {[['invoiceNumber', 'No.', 'text'], ['date', 'Date', 'date'], ['dueDate', 'Due', 'date']].map(([key, label, type]) => (
            <label key={key} className="flex items-center gap-1 text-xs text-gray-600"><span className="w-8 shrink-0">{label}</span>
              <Box label={label} type={type} value={invoice[key]} onChange={(v) => updateRoot(key, v)} />
            </label>
          ))}
        </div>
      </div>

      <div className="shrink-0 rounded-md px-2 py-1" style={{ backgroundColor: invoice.brandColor + '0d' }}>
        <p className="text-xs font-semibold mb-0.5">Bill to</p>
        <div className="grid grid-cols-3 gap-1">
          {[['name', 'Client name'], ['email', 'Email'], ['phone', 'Phone'], ['address', 'Address'], ['mobile', 'Mobile'], ['fax', 'Fax']].map(field(invoice.billTo, updateBillTo))}
        </div>
      </div>

      <div className="shrink-0">
        <div className="flex gap-2 pr-7 pb-0.5 mb-1 border-b-2 text-xs font-semibold text-gray-600" style={{ borderColor: invoice.brandColor }}>
          <span className="flex-1">Description</span><span className="w-20">Price</span><span className="w-14">Qty</span><span className="w-20 text-right">Amount</span>
        </div>
        <div className="max-h-[52px] overflow-y-auto space-y-1">
          {invoice.lineItems.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <Box label="What did you sell?" className="flex-1" value={item.description} onChange={(v) => updateLineItem(i, 'description', v)} />
              <Box label="Price" type="number" min="0" className="!w-20" value={item.rate || ''} onChange={(v) => updateLineItem(i, 'rate', toNumber(v))} />
              <Box label="Qty" type="number" min="0" className="!w-14" value={item.quantity || ''} onChange={(v) => updateLineItem(i, 'quantity', toNumber(v))} />
              <span className="w-20 shrink-0 truncate text-right text-[13px] font-semibold">{amount(item.rate * item.quantity)}</span>
              <button type="button" aria-label={`Remove item ${i + 1}`} onClick={() => removeLineItem(i)} className="w-5 shrink-0 text-gray-400 hover:text-red-600">✕</button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addLineItem} className="block text-xs font-semibold text-[#14634a]">+ Add item</button>
      </div>

      <div className="shrink-0 grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          {[['notes', 'Notes for your client'], ['terms', 'Terms and conditions']].map(([key, label]) => (
            <textarea rows={1} key={key} aria-label={label} placeholder={label} value={invoice[key]} onChange={(e) => updateRoot(key, e.target.value)}
              className={`${box} !h-auto flex-1 resize-none py-1`} />
          ))}
        </div>
        <div className="space-y-0.5">
          {total('Subtotal', amount(invoice.subtotal))}
          {[['taxRate', 'Tax %'], ['discount', 'Discount'], ['shipping', 'Shipping']].map(([key, label]) => (
            <div key={key} className="flex items-center justify-between gap-2 text-[13px] text-gray-600">
              <span className="mr-auto">{label}</span>
              {key === 'discount' && (
                <select aria-label="Discount type" value={invoice.discountType} onChange={(e) => updateRoot('discountType', e.target.value)} className={`${box} !w-12 !px-1`}>
                  <option value="percent">%</option><option value="fixed">{sym}</option>
                </select>
              )}
              <Box label={label} placeholder="0" type="number" min="0" className="!w-20 text-right" value={invoice[key] || ''} onChange={(v) => updateRoot(key, toNumber(v))} />
            </div>
          ))}
          <div className="flex justify-between border-t-2 pt-0.5 font-bold" style={{ borderColor: invoice.brandColor }}><span>Total</span><span>{amount(invoice.total)}</span></div>
        </div>
      </div>
      <p className="shrink-0 text-center text-[11px] text-gray-500">Thank you for your business!</p>
    </div>
  )
}
