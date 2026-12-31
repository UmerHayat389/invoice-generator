import { create } from 'zustand'

const defaultInvoice = {
  invoiceNumber: 'INV-0001',
  status: 'draft',
  date: '',
  dueDate: '',
  paymentTerms: 'Net 30',
  currency: 'USD',
  brandColor: '#111111',

  from: {
    name: '', email: '', address: '',
    phone: '', mobile: '', fax: '', businessNo: '', logo: '',
  },

  billTo: {
    name: '', email: '', address: '',
    phone: '', mobile: '', fax: '', businessNo: '',
  },

  lineItems: [
    { description: '', quantity: 1, rate: 0, amount: 0 },
  ],

  subtotal: 0,
  taxRate: 0,
  taxAmount: 0,
  discount: 0,
  discountType: 'percent',
  discountAmt: 0,
  shipping: 0,
  total: 0,
  notes: '',
  terms: '',
}

function recalculate(invoice) {
  const subtotal = invoice.lineItems.reduce((sum, item) => sum + (item.amount || 0), 0)
  const discountAmt =
    invoice.discountType === 'percent'
      ? (subtotal * (invoice.discount || 0)) / 100
      : invoice.discount || 0
  const taxable = subtotal - discountAmt
  const taxAmount = (taxable * (invoice.taxRate || 0)) / 100
  const total = taxable + taxAmount + (invoice.shipping || 0)
  return { subtotal, discountAmt, taxAmount, total }
}

const useInvoiceStore = create((set) => ({
  invoice: { ...defaultInvoice },

  updateRoot: (key, value) =>
    set((state) => {
      const updated = { ...state.invoice, [key]: value }
      return { invoice: { ...updated, ...recalculate(updated) } }
    }),

  updateFrom: (key, value) =>
    set((state) => ({
      invoice: { ...state.invoice, from: { ...state.invoice.from, [key]: value } },
    })),

  updateBillTo: (key, value) =>
    set((state) => ({
      invoice: { ...state.invoice, billTo: { ...state.invoice.billTo, [key]: value } },
    })),

  updateLineItem: (index, key, value) =>
    set((state) => {
      const lineItems = state.invoice.lineItems.map((item, i) => {
        if (i !== index) return item
        const updated = { ...item, [key]: value }
        if (key === 'rate' || key === 'quantity') {
          updated.amount = (updated.rate || 0) * (updated.quantity || 0)
        }
        return updated
      })
      const updated = { ...state.invoice, lineItems }
      return { invoice: { ...updated, ...recalculate(updated) } }
    }),

  addLineItem: () =>
    set((state) => ({
      invoice: {
        ...state.invoice,
        lineItems: [...state.invoice.lineItems, { description: '', quantity: 1, rate: 0, amount: 0 }],
      },
    })),

  removeLineItem: (index) =>
    set((state) => {
      const lineItems = state.invoice.lineItems.filter((_, i) => i !== index)
      const updated = { ...state.invoice, lineItems }
      return { invoice: { ...updated, ...recalculate(updated) } }
    }),

  resetInvoice: () => set({ invoice: { ...defaultInvoice } }),
  loadInvoice: (data) => set({ invoice: { ...defaultInvoice, ...data } }),
}))

export default useInvoiceStore
