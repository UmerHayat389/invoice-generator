import mongoose from 'mongoose'

const ClientSchema = new mongoose.Schema({
  userId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true, trim: true },
  email:   { type: String, lowercase: true, default: '' },
  address: { type: String, default: '' },
  phone:   { type: String, default: '' },
  mobile:  { type: String, default: '' },
  fax:     { type: String, default: '' },
}, { timestamps: true })

export default mongoose.models.Client || mongoose.model('Client', ClientSchema)