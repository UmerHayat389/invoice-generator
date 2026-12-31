'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { invoiceAPI } from '@/lib/api'
import { getStatusColor } from '@/utils/formatters'
import { getCurrencySymbol } from '@/utils/currencies'
import { formatDate } from '@/utils/formatters'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')

  useEffect(() => {
    fetchInvoices()
  }, [])

  const fetchInvoices = async () => {
    try {
      const res = await invoiceAPI.getAll()
      setInvoices(res.data)
    } catch {
      toast.error('Please login to view invoices')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this invoice?')) return
    try {
      await invoiceAPI.delete(id)
      setInvoices((prev) => prev.filter((inv) => inv._id !== id))
      toast.success('Invoice deleted')
    } catch {
      toast.error('Failed to delete')
    }
  }

  const filtered = invoices.filter((inv) =>
    inv.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
    inv.billTo?.name?.toLowerCase().includes(search.toLowerCase())
  )

  const totalRevenue = invoices
    .filter((i) => i.status === 'paid')
    .reduce((s, i) => s + (i.total || 0), 0)

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-bold text-gray-900">InvoiceApp</span>
          </Link>
          <Link href="/invoice"
            className="flex items-center gap-1.5 bg-blue-600 text-white text-sm
              font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            + New Invoice
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Invoices', value: invoices.length, color: 'text-gray-800' },
            { label: 'Paid',    value: invoices.filter(i => i.status === 'paid').length,    color: 'text-emerald-600' },
            { label: 'Pending', value: invoices.filter(i => i.status === 'sent').length,    color: 'text-blue-600' },
            { label: 'Revenue', value: `$${totalRevenue.toFixed(2)}`, color: 'text-purple-600' },
          ].map((s) => (
            <div key={s.label}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Search & Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">All Invoices</h2>
            <input
              type="text"
              placeholder="Search invoices..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500/20
                focus:border-blue-500 w-48 transition-all"
            />
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent
                rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">📄</div>
              <p className="text-gray-400 font-medium">No invoices yet</p>
              <p className="text-gray-300 text-sm mt-1">Create your first invoice to get started</p>
              <Link href="/invoice"
                className="inline-block mt-4 bg-blue-600 text-white text-sm
                  px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Create Invoice
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {['Invoice #', 'Client', 'Date', 'Due Date', 'Amount', 'Status', ''].map((h) => (
                      <th key={h} className="px-6 py-3 text-left text-xs font-semibold
                        text-gray-400 uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((inv) => {
                    const sc = getStatusColor(inv.status)
                    const sym = getCurrencySymbol(inv.currency)
                    return (
                      <tr key={inv._id}
                        className="hover:bg-gray-50 transition-colors group">
                        <td className="px-6 py-4">
                          <span className="font-semibold text-blue-600">
                            {inv.invoiceNumber}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-700 font-medium">
                          {inv.billTo?.name || '—'}
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                          {formatDate(inv.date)}
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                          {inv.dueDate ? formatDate(inv.dueDate) : '—'}
                        </td>
                        <td className="px-6 py-4 font-semibold text-gray-800">
                          {sym}{inv.total?.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium
                            ${sc.bg} ${sc.text}`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2
                            opacity-0 group-hover:opacity-100 transition-opacity">
                            <Link href={`/invoice?id=${inv._id}`}
                              className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(inv._id)}
                              className="text-xs text-red-400 hover:text-red-600 font-medium">
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}