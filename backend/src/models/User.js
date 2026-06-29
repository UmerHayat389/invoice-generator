import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const UserSchema = new mongoose.Schema({
  name:              { type: String, required: true, trim: true },
  email:             { type: String, required: true, unique: true, lowercase: true },
  password:          { type: String, minlength: 6 },
  businessName:      { type: String, default: '' },
  logo:              { type: String, default: '' },
  defaultCurrency:   { type: String, default: 'USD' },
  invoicePrefix:     { type: String, default: 'INV-' },
  nextInvoiceNumber: { type: Number, default: 1 },
}, { timestamps: true })

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

UserSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password)
}

UserSchema.methods.toJSON = function () {
  const obj = this.toObject()
  delete obj.password
  return obj
}

export default mongoose.models.User || mongoose.model('User', UserSchema)