'use client'
import useInvoiceStore from '@/store/invoiceStore'
import Input from '@/components/ui/Input'

export default function NotesSection() {
  const { invoice, updateRoot } = useInvoiceStore()

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="font-semibold">Notes & Terms</h2>
      </div>
      <div className="space-y-3">
        <Input
          label="Notes"
          placeholder="Thank you for your business! Payment due within 30 days."
          value={invoice.notes}
          onChange={(e) => updateRoot('notes', e.target.value)}
          rows={3}
        />
        <Input
          label="Terms & Conditions"
          placeholder="Late payments subject to 1.5% monthly interest."
          value={invoice.terms}
          onChange={(e) => updateRoot('terms', e.target.value)}
          rows={2}
        />
      </div>
    </div>
  )
}