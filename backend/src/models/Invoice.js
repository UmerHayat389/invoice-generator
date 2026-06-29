import mongoose from 'mongoose'

const LineItemSchema = new mongoose.Schema({
  description: { type: String, default: '' },
  rate:        { type: Number, default: 0 },
  quantity:    { type: Number, default: 1 },
  amount:      { type: Number, default: 0 },
}, { _id: false })

const PartySchema = new mongoose.Schema({
  name:       { type: String, default: '' },
  email:      { type: String, default: '' },
  address:    { type: String, default: '' },
  phone:      { type: String, default: '' },
  mobile:     { type: String, default: '' },
  fax:        { type: String, default: '' },
  businessNo: { type: String, default: '' },
  logo:       { type: String, default: '' },
}, { _id: false })

const InvoiceSchema = new mongoose.Schema({
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  invoiceNumber: { type: String, required: true },
  status: {
    type:    String,
    enum:    ['draft', 'sent', 'paid', 'overdue'],
    default: 'draft',
  },
  from:   { type: PartySchema, default: () => ({}) },
  billTo: { type: PartySchema, default: () => ({}) },
  date:         { type: Date, default: Date.now },
  dueDate:      { type: Date },
  paymentTerms: { type: String, default: 'Net 30' },
  lineItems:    { type: [LineItemSchema], default: [] },
  subtotal:     { type: Number, default: 0 },
  taxRate:      { type: Number, default: 0 },
  taxAmount:    { type: Number, default: 0 },
  discount:     { type: Number, default: 0 },
  discountType: { type: String, enum: ['percent', 'fixed'], default: 'percent' },
  discountAmt:  { type: Number, default: 0 },
  shipping:     { type: Number, default: 0 },
  total:        { type: Number, default: 0 },
  currency:     { type: String, default: 'USD' },
  brandColor:   { type: String, default: '#2563eb' },
  notes:        { type: String, default: '' },
  terms:        { type: String, default: '' },
}, { timestamps: true })

export default mongoose.models.Invoice || mongoose.model('Invoice', InvoiceSchema)