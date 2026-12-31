'use client'
import useInvoiceStore from '@/store/invoiceStore'
import { getCurrencySymbol } from '@/utils/currencies'
import { formatDate } from '@/utils/formatters'

export default function InvoicePreview({ editable = false, hints = false, id }) {
  const { invoice, updateRoot, updateFrom, updateBillTo, updateLineItem, addLineItem, removeLineItem } = useInvoiceStore()
  const sym = getCurrencySymbol(invoice.currency)

  // In edit mode a value becomes an input that looks like the text it replaces
  const field = (label, value, onChange, { type = 'text', area, className = '', show } = {}) => {
    if (!editable) return show ?? value
    const props = {
      'aria-label': label, placeholder: label, value: value ?? '', onChange: (e) => onChange(e.target.value),
      className: `min-w-0 w-full rounded border border-dashed border-gray-300 bg-transparent px-1 outline-none hover:border-gray-500 focus:border-solid focus:border-[#14634a] focus:bg-white ${className}`,
    }
    return area ? <textarea rows={2} {...props} /> : <input type={type} min={type === 'number' ? 0 : undefined} {...props} />
  }
  const number = (label, value, onChange, show, className = 'text-right') =>
    field(label, value || '', (v) => onChange(parseFloat(v) || 0), { type: 'number', show, className })
  const party = (data, update, keys) => editable
    ? keys.map(([key, label]) => <div key={key} className="text-sm">{field(label, data[key], (v) => update(key, v))}</div>)
    : <Lines items={keys.map(([key, label, prefix = '']) => data[key] ? prefix + data[key] : (data === invoice.from ? ['address', 'email'] : ['address']).includes(key) && hint(label))} />
  // Grey titles for must-have details, never in the PDF
  const hint = (text) => hints && <span style={{ color: '#9ca3af' }}>{text}</span>
  // The finished invoice only shows what has been filled in
  const items = editable || hints ? invoice.lineItems : invoice.lineItems.filter((item) => item.description || item.rate)
  const hasClient = ['name', 'address', 'email', 'phone', 'mobile', 'fax'].some((key) => invoice.billTo[key])
  const extras = invoice.taxRate > 0 || invoice.discount > 0 || invoice.shipping > 0
  const contact = [['address', 'Address'], ['email', 'Email'], ['phone', 'Phone']]
  const pickLogo = (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 2 * 1024 * 1024) return alert('Logo must be under 2MB')
    const reader = new FileReader()
    reader.onload = () => updateFrom('logo', reader.result)
    reader.readAsDataURL(file)
  }
  const logo = invoice.from.logo && <img src={invoice.from.logo} alt="Logo" className="h-20 max-w-56 object-contain mb-3" />

  return (
    <div>
      <div
        id={id}
        className="bg-white border border-gray-200 overflow-hidden flex flex-col"
        style={{ minHeight: editable ? undefined : '1123px' }}
      >
        {/* Header */}
        <div className="px-8 py-10 flex justify-between items-start gap-6" style={{ borderTop: `8px solid ${invoice.brandColor}` }}>
          <div>
            {editable ? (
              <label className="inline-block cursor-pointer mb-2">
                {logo || <span className="inline-block rounded border-2 border-dashed border-gray-300 px-6 py-4 text-sm text-gray-500">+ Add logo</span>}
                <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={pickLogo} />
              </label>
            ) : logo}
            {editable && invoice.from.logo && (
              <button type="button" onClick={() => updateFrom('logo', '')} className="block mb-2 text-xs text-red-600">Remove logo</button>
            )}
            <div className="text-xl font-bold" style={{ color: '#111827' }}>
              {field('Your business name', invoice.from.name, (v) => updateFrom('name', v), { show: invoice.from.name || hint('Your business name') })}
            </div>
            {party(invoice.from, updateFrom, [...contact, ['businessNo', 'Tax number', 'Tax no. ']])}
          </div>
          <div className="text-right">
            <h1 className="font-display text-4xl font-bold mb-3" style={{ color: invoice.brandColor }}>Invoice</h1>
            {editable ? (
              <div className="ml-auto w-44 space-y-1 text-sm">
                {field('Invoice number', invoice.invoiceNumber, (v) => updateRoot('invoiceNumber', v), { className: 'text-right' })}
                {[['date', 'Date'], ['dueDate', 'Due']].map(([key, label]) => (
                  <label key={key} className="flex items-center gap-1">{label}
                    {field(label, invoice[key], (v) => updateRoot(key, v), { type: 'date' })}
                  </label>
                ))}
              </div>
            ) : (
              <Lines items={[invoice.invoiceNumber && `#${invoice.invoiceNumber}`, invoice.date && `Date: ${formatDate(invoice.date)}`, invoice.dueDate ? `Due: ${formatDate(invoice.dueDate)}` : hint('Due date')]} />
            )}
          </div>
        </div>

        {(editable || hints || hasClient) && (
        <div className="mx-8 p-4 rounded-lg" style={{ backgroundColor: invoice.brandColor + '12' }}>
          <p className="text-sm font-semibold mb-1" style={{ color: invoice.brandColor }}>Bill to</p>
          <div className="font-semibold" style={{ color: '#111827' }}>
            {field('Client name', invoice.billTo.name, (v) => updateBillTo('name', v), { show: invoice.billTo.name || hint('Client name') })}
          </div>
          {party(invoice.billTo, updateBillTo, [...contact, ['mobile', 'Mobile', 'Mobile: '], ['fax', 'Fax', 'Fax: ']])}
        </div>
        )}

        {/* Line Items */}
        <div className="px-8 py-10">
          {items.length > 0 && (
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `2px solid ${invoice.brandColor}` }}>
                <th className="text-left py-2 text-gray-600 font-semibold">Description</th>
                <th className="text-right py-2 text-gray-600 font-semibold w-24">Rate</th>
                <th className="text-right py-2 text-gray-600 font-semibold w-16">Qty</th>
                <th className="text-right py-2 text-gray-600 font-semibold w-28">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((item, index) => (
                <tr key={index}>
                  <td className="py-3 text-gray-700">{field('Item description', item.description, (v) => updateLineItem(index, 'description', v), { show: item.description || hint('Item description') })}</td>
                  <td className="py-3 text-right text-gray-600">{number('Price', item.rate, (v) => updateLineItem(index, 'rate', v), `${sym}${(item.rate || 0).toFixed(2)}`)}</td>
                  <td className="py-3 text-right text-gray-600">{number('Qty', item.quantity, (v) => updateLineItem(index, 'quantity', v), item.quantity)}</td>
                  <td className="py-3 text-right font-semibold text-gray-800 whitespace-nowrap">
                    {sym}{((item.rate || 0) * (item.quantity || 0)).toFixed(2)}
                    {editable && <button type="button" aria-label={`Remove item ${index + 1}`} onClick={() => removeLineItem(index)} className="ml-2 text-red-600">✕</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          )}
          {editable && <button type="button" onClick={addLineItem} className="mt-2 text-sm font-semibold text-[#14634a]">+ Add item</button>}
        </div>

        {/* Totals */}
        <div className="px-8 pb-6">
          <div className="ml-auto max-w-xs space-y-2">
            {editable && [['taxRate', 'Tax (%)'], ['discount', 'Discount'], ['shipping', 'Shipping']].map(([key, label]) => (
              <div key={key} className="flex items-center justify-between gap-2 text-sm">
                <span>{label}</span>
                {key === 'discount' && (
                  <select aria-label="Discount type" value={invoice.discountType} onChange={(e) => updateRoot('discountType', e.target.value)} className="ml-auto rounded border border-gray-300">
                    <option value="percent">%</option><option value="fixed">{sym}</option>
                  </select>
                )}
                <div className="w-24">{number(label, invoice[key], (v) => updateRoot(key, v))}</div>
              </div>
            ))}
            {extras && (
              <TotalRow label="Subtotal" value={`${sym}${(invoice.subtotal || 0).toFixed(2)}`} />
            )}
            {invoice.taxRate > 0 && (
              <TotalRow label={`Tax (${invoice.taxRate}%)`} value={`${sym}${(invoice.taxAmount || 0).toFixed(2)}`} />
            )}
            {invoice.discount > 0 && (
              <TotalRow label="Discount" value={`-${sym}${(invoice.discountAmt || 0).toFixed(2)}`} />
            )}
            {invoice.shipping > 0 && (
              <TotalRow label="Shipping" value={`${sym}${Number(invoice.shipping).toFixed(2)}`} />
            )}
            <div className="border-t-2 pt-2 flex justify-between items-center"
              style={{ borderColor: invoice.brandColor }}>
              <span className="font-bold text-gray-800 text-base">Total</span>
              <span className="font-bold text-xl" style={{ color: invoice.brandColor }}>
                {sym}{(invoice.total || 0).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1" />
        {/* Notes */}
        {(editable || invoice.notes || invoice.terms) && (
          <div className="px-8 pb-8 space-y-3 border-t border-gray-100 pt-4">
            {(editable || invoice.notes) && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Notes</p>
                <div className="text-sm text-gray-600">{field('Notes', invoice.notes, (v) => updateRoot('notes', v), { area: true, show: invoice.notes })}</div>
              </div>
            )}
            {(editable || invoice.terms) && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Terms</p>
                <div className="text-sm text-gray-600">{field('Terms', invoice.terms, (v) => updateRoot('terms', v), { area: true, show: invoice.terms })}</div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="px-8 py-4 text-center" style={{ backgroundColor: invoice.brandColor + '10' }}>
          <p className="text-xs text-gray-400">Thank you for your business!</p>
        </div>
      </div>
    </div>
  )
}

function Lines({ items }) {
  return items.filter(Boolean).map((text, i) => (
    <p key={i} className="text-sm whitespace-pre-line" style={{ color: '#4b5563' }}>{text}</p>
  ))
}

function TotalRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-700">{value}</span>
    </div>
  )
}