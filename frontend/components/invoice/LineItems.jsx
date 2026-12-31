'use client'
import useInvoiceStore from '@/store/invoiceStore'
import { getCurrencySymbol } from '@/utils/currencies'

export default function LineItems() {
  const { invoice, updateLineItem, addLineItem, removeLineItem } = useInvoiceStore()
  const sym = getCurrencySymbol(invoice.currency)

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="font-semibold">Items</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs text-gray-400 font-medium pb-3 w-1/2">Description</th>
              <th className="text-right text-xs text-gray-400 font-medium pb-3 px-2">Rate</th>
              <th className="text-right text-xs text-gray-400 font-medium pb-3 px-2">Qty</th>
              <th className="text-right text-xs text-gray-400 font-medium pb-3">Amount</th>
              <th className="pb-3 w-8"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {invoice.lineItems.map((item, index) => (
              <tr key={index} className="group">
                <td className="py-2 pr-2">
                  <input
                    className="w-full px-2 py-1.5 text-sm text-gray-700 border border-transparent
                      rounded-lg bg-gray-50 focus:bg-white focus:border-blue-300
                      focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                    placeholder="Item description"
                    value={item.description}
                    onChange={(e) => updateLineItem(index, 'description', e.target.value)}
                  />
                </td>
                <td className="py-2 px-2">
                  <input
                    type="number"
                    className="w-24 px-2 py-1.5 text-sm text-right text-gray-700 border border-transparent
                      rounded-lg bg-gray-50 focus:bg-white focus:border-blue-300
                      focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                    placeholder="0.00"
                    value={item.rate || ''}
                    onChange={(e) => updateLineItem(index, 'rate', parseFloat(e.target.value) || 0)}
                  />
                </td>
                <td className="py-2 px-2">
                  <input
                    type="number"
                    className="w-16 px-2 py-1.5 text-sm text-right text-gray-700 border border-transparent
                      rounded-lg bg-gray-50 focus:bg-white focus:border-blue-300
                      focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
                    placeholder="1"
                    value={item.quantity || ''}
                    onChange={(e) => updateLineItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                  />
                </td>
                <td className="py-2 pl-2 text-right font-semibold text-gray-700 whitespace-nowrap">
                  {sym}{((item.rate || 0) * (item.quantity || 0)).toFixed(2)}
                </td>
                <td className="py-2 pl-2">
                  <button
                    onClick={() => removeLineItem(index)}
                    className="w-6 h-6 flex items-center justify-center rounded-full
                      text-gray-300 hover:text-red-400 hover:bg-red-50
                      transition-all"
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={addLineItem}
        className="mt-4 flex items-center gap-1.5 text-sm text-blue-600
          hover:text-blue-700 font-medium transition-colors"
      >
        <span className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-lg leading-none">+</span>
        Add Line Item
      </button>
    </div>
  )
}