'use client'
import useInvoiceStore from '@/store/invoiceStore'
import { getCurrencySymbol } from '@/utils/currencies'

export default function TotalsSection() {
  const { invoice, updateRoot } = useInvoiceStore()
  const sym = getCurrencySymbol(invoice.currency)

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="font-semibold">Summary</h2>
      </div>

      <div className="space-y-3 max-w-sm ml-auto">
        <Row label="Subtotal" value={`${sym}${(invoice.subtotal || 0).toFixed(2)}`} />

        {/* Tax */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-gray-500 whitespace-nowrap">Tax (%)</span>
          <input
            type="number"
            min="0"
            max="100"
            className="w-28 px-3 py-1.5 text-sm text-right border border-gray-200
              rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20
              focus:border-blue-500 transition-all"
            placeholder="0"
            value={invoice.taxRate || ''}
            onChange={(e) => updateRoot('taxRate', parseFloat(e.target.value) || 0)}
          />
        </div>

        {/* Discount */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-gray-500 whitespace-nowrap">Discount</span>
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              className="w-20 px-3 py-1.5 text-sm text-right border border-gray-200
                rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20
                focus:border-blue-500 transition-all"
              placeholder="0"
              value={invoice.discount || ''}
              onChange={(e) => updateRoot('discount', parseFloat(e.target.value) || 0)}
            />
            <select
              className="px-2 py-1.5 text-sm border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              value={invoice.discountType}
              onChange={(e) => updateRoot('discountType', e.target.value)}
            >
              <option value="percent">%</option>
              <option value="fixed">{sym}</option>
            </select>
          </div>
        </div>

        {/* Shipping */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-gray-500 whitespace-nowrap">Shipping</span>
          <input
            type="number"
            min="0"
            className="w-28 px-3 py-1.5 text-sm text-right border border-gray-200
              rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20
              focus:border-blue-500 transition-all"
            placeholder="0.00"
            value={invoice.shipping || ''}
            onChange={(e) => updateRoot('shipping', parseFloat(e.target.value) || 0)}
          />
        </div>

        {/* Computed rows */}
        {invoice.taxRate > 0 && (
          <Row label={`Tax (${invoice.taxRate}%)`} value={`${sym}${(invoice.taxAmount || 0).toFixed(2)}`} muted />
        )}
        {invoice.discount > 0 && (
          <Row label="Discount" value={`-${sym}${(invoice.discountAmt || 0).toFixed(2)}`} muted />
        )}

        {/* Total */}
        <div className="border-t border-gray-100 pt-3 mt-2">
          <div className="flex justify-between items-center">
            <span className="font-bold text-gray-800 text-base">Total</span>
            <span className="font-bold text-blue-600 text-xl">
              {sym}{(invoice.total || 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value, muted }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className={muted ? 'text-gray-400' : 'text-gray-500'}>{label}</span>
      <span className={muted ? 'text-gray-500' : 'font-medium text-gray-700'}>{value}</span>
    </div>
  )
}