'use client'
import useInvoiceStore from '@/store/invoiceStore'
import Input from '@/components/ui/Input'

export default function BillToSection() {
  const { invoice, updateBillTo } = useInvoiceStore()

  const fields = [
    { key: 'name',    label: 'Client Name',    placeholder: 'Client / Company Name', max: 100 },
    { key: 'email',   label: 'Client Email',   placeholder: 'client@email.com',      max: 100 },
    { key: 'address', label: 'Client Address', placeholder: '456 Client St, City',   max: 200 },
    { key: 'phone',   label: 'Phone',          placeholder: '+1 234 567 8900',       max: 30  },
    { key: 'mobile',  label: 'Mobile',         placeholder: 'Optional',              max: 30  },
    { key: 'fax',     label: 'Fax',            placeholder: 'Optional',              max: 30  },
  ]

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="font-semibold">Bill To</h2>
      </div>
      <div className="space-y-3">
        {fields.map((f) => (
          <Input
            key={f.key}
            label={f.label}
            placeholder={f.placeholder}
            value={invoice.billTo[f.key] || ''}
            onChange={(e) => updateBillTo(f.key, e.target.value)}
            maxLength={f.max}
          />
        ))}
      </div>
    </div>
  )
}