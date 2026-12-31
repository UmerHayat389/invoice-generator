'use client'
import useInvoiceStore from '@/store/invoiceStore'
import Input from '@/components/ui/Input'

export default function FromSection() {
  const { invoice, updateFrom } = useInvoiceStore()

  const fields = [
    { key: 'name',       label: 'Your Name / Business', placeholder: 'Your Business Name',    max: 100 },
    { key: 'email',      label: 'Email',                placeholder: 'you@email.com',          max: 100 },
    { key: 'address',    label: 'Address',              placeholder: '123 Main St, City, Country', max: 200 },
    { key: 'phone',      label: 'Phone',                placeholder: '+1 234 567 8900',        max: 30  },
    { key: 'businessNo', label: 'Business / Tax No.',   placeholder: 'Optional',               max: 50  },
  ]

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="font-semibold">From</h2>
      </div>
      <div className="space-y-3">
        {fields.map((f) => (
          <Input
            key={f.key}
            label={f.label}
            placeholder={f.placeholder}
            value={invoice.from[f.key] || ''}
            onChange={(e) => updateFrom(f.key, e.target.value)}
            maxLength={f.max}
          />
        ))}
      </div>
    </div>
  )
}