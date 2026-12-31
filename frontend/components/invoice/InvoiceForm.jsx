'use client'
import { useEffect, useState } from 'react'
import useInvoiceStore from '@/store/invoiceStore'
import LogoUpload from './LogoUpload'
import FromSection from './FromSection'
import BillToSection from './BillToSection'
import LineItems from './LineItems'
import TotalsSection from './TotalsSection'
import NotesSection from './NotesSection'
import Select from '@/components/ui/Select'
import Input from '@/components/ui/Input'
import { currencies } from '@/utils/currencies'

export default function InvoiceForm() {
  const { invoice, updateRoot } = useInvoiceStore()
  const [step, setStep] = useState(0)
  const tabs = ['Details', 'From', 'Bill to', 'Items', 'Totals', 'Notes']

  useEffect(() => {
    if (!invoice.date) {
      updateRoot('date', new Date().toISOString().split('T')[0])
    }
  }, [])

  const currencyOptions = currencies.map((c) => ({
    value: c.code,
    label: `${c.code} — ${c.symbol}`,
  }))

  const statusOptions = [
    { value: 'draft',   label: 'Draft' },
    { value: 'sent',    label: 'Sent' },
    { value: 'paid',    label: 'Paid' },
    { value: 'overdue', label: 'Overdue' },
  ]

  return (
    <div className="h-full flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex border-b border-gray-200 overflow-x-auto shrink-0">
        {tabs.map((name, i) => (
          <button key={name} onClick={() => setStep(i)} aria-pressed={i === step}
            className={`flex-1 whitespace-nowrap px-3 py-3 text-sm font-semibold border-b-2 ${i === step ? 'border-[#14634a] text-[#14634a]' : 'border-transparent text-gray-500'}`}>
            {name}
          </button>
        ))}
      </div>

      <div className="compact flex-1 min-h-0 overflow-y-auto">
        {step === 0 && (
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-5 sm:items-start">
          <LogoUpload />
          <div className="flex-1 w-full space-y-4">
            <Input
              label="Invoice Number"
              value={invoice.invoiceNumber}
              onChange={(e) => updateRoot('invoiceNumber', e.target.value)}
              placeholder="INV-0001"
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Invoice Date"
                type="date"
                value={invoice.date}
                onChange={(e) => updateRoot('date', e.target.value)}
              />
              <Input
                label="Due Date"
                type="date"
                value={invoice.dueDate}
                onChange={(e) => updateRoot('dueDate', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Currency"
                value={invoice.currency}
                onChange={(e) => updateRoot('currency', e.target.value)}
                options={currencyOptions}
              />
              <Select
                label="Status"
                value={invoice.status}
                onChange={(e) => updateRoot('status', e.target.value)}
                options={statusOptions}
              />
            </div>

            {/* Brand Color */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Brand Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={invoice.brandColor}
                  onChange={(e) => updateRoot('brandColor', e.target.value)}
                  className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer p-0.5"
                />
                <div className="flex gap-2">
                  {['#2563eb','#7c3aed','#db2777','#059669','#d97706','#dc2626','#111111'].map((color) => (
                    <button
                      key={color}
                      onClick={() => updateRoot('brandColor', color)}
                      className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: color,
                        borderColor: invoice.brandColor === color ? '#1f2937' : 'transparent'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        )}
        {step === 1 && <FromSection />}
        {step === 2 && <BillToSection />}
        {step === 3 && <LineItems />}
        {step === 4 && <TotalsSection />}
        {step === 5 && <NotesSection />}
      </div>

      <div className="shrink-0 flex justify-between border-t border-gray-200 px-4 py-2 text-sm font-semibold">
        <button onClick={() => setStep(step - 1)} disabled={step === 0} className="px-3 py-1.5 disabled:opacity-30">Back</button>
        <button onClick={() => setStep(step + 1)} disabled={step === tabs.length - 1}
          className="px-5 py-1.5 rounded-lg bg-[#14634a] text-white disabled:opacity-30">Next</button>
      </div>
    </div>
  )
}
