'use client'
import useInvoiceStore from '@/store/invoiceStore'
import { getCurrencySymbol } from '@/utils/currencies'
import { formatDate } from '@/utils/formatters'

export default function InvoicePreview() {
  const { invoice } = useInvoiceStore()
  const sym = getCurrencySymbol(invoice.currency)

  return (
    <div>
      <div
        id="invoice-preview"
        className="bg-white border border-gray-200 overflow-hidden"
        style={{ minHeight: '842px' }}
      >
        {/* Header */}
        <div className="p-8 pb-6" style={{ borderBottom: `4px solid ${invoice.brandColor}` }}>
          <div className="flex justify-between items-start">
            <div>
              {invoice.from.logo && (
                <img src={invoice.from.logo} alt="Logo" className="h-16 object-contain mb-3" />
              )}
              <h1 className="font-display text-4xl font-bold text-gray-800">Invoice</h1>
              <p className="text-gray-400 text-sm mt-1">#{invoice.invoiceNumber}</p>
            </div>
            <div className="text-right">
              <div className="mt-3 text-sm text-gray-500 space-y-1">
                {invoice.date && (
                  <p><span className="font-medium">Date:</span> {formatDate(invoice.date)}</p>
                )}
                {invoice.dueDate && (
                  <p><span className="font-medium">Due:</span> {formatDate(invoice.dueDate)}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* From / Bill To */}
        <div className="px-8 py-6 grid grid-cols-2 gap-8 bg-gray-50">
          <div>
            <p className="text-sm text-gray-500 mb-2">From</p>
            <p className="font-semibold text-gray-800">{invoice.from.name || 'Your Business'}</p>
            <p className="text-sm text-gray-500">{invoice.from.email}</p>
            <p className="text-sm text-gray-500 whitespace-pre-line">{invoice.from.address}</p>
            <p className="text-sm text-gray-500">{invoice.from.phone}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Bill To</p>
            <p className="font-semibold text-gray-800">{invoice.billTo.name || 'Client Name'}</p>
            <p className="text-sm text-gray-500">{invoice.billTo.email}</p>
            <p className="text-sm text-gray-500 whitespace-pre-line">{invoice.billTo.address}</p>
            <p className="text-sm text-gray-500">{invoice.billTo.phone}</p>
          </div>
        </div>

        {/* Line Items */}
        <div className="px-8 py-6">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `2px solid ${invoice.brandColor}` }}>
                <th className="text-left py-2 text-gray-600 font-semibold">Description</th>
                <th className="text-right py-2 text-gray-600 font-semibold">Rate</th>
                <th className="text-right py-2 text-gray-600 font-semibold">Qty</th>
                <th className="text-right py-2 text-gray-600 font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {invoice.lineItems.map((item, index) => (
                <tr key={index}>
                  <td className="py-3 text-gray-700">{item.description || '-'}</td>
                  <td className="py-3 text-right text-gray-600">{sym}{(item.rate || 0).toFixed(2)}</td>
                  <td className="py-3 text-right text-gray-600">{item.quantity}</td>
                  <td className="py-3 text-right font-semibold text-gray-800">
                    {sym}{((item.rate || 0) * (item.quantity || 0)).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="px-8 pb-6">
          <div className="ml-auto max-w-xs space-y-2">
            <TotalRow label="Subtotal" value={`${sym}${(invoice.subtotal || 0).toFixed(2)}`} />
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

        {/* Notes */}
        {(invoice.notes || invoice.terms) && (
          <div className="px-8 pb-8 space-y-3 border-t border-gray-100 pt-4">
            {invoice.notes && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Notes</p>
                <p className="text-sm text-gray-600">{invoice.notes}</p>
              </div>
            )}
            {invoice.terms && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Terms</p>
                <p className="text-sm text-gray-600">{invoice.terms}</p>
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

function TotalRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-700">{value}</span>
    </div>
  )
}