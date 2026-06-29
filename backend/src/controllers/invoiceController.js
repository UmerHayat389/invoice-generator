import Invoice from '../models/Invoice.js'
import User from '../models/User.js'

// @GET /api/invoices
export const getInvoices = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query

    const query = { userId: req.user._id }

    if (status) query.status = status

    if (search) {
      query.$or = [
        { invoiceNumber: { $regex: search, $options: 'i' } },
        { 'billTo.name': { $regex: search, $options: 'i' } },
        { 'billTo.email': { $regex: search, $options: 'i' } },
      ]
    }

    const total = await Invoice.countDocuments(query)
    const invoices = await Invoice.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))

    res.json({
      success: true,
      invoices,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
      },
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @GET /api/invoices/:id
export const getInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({
      _id: req.user ? req.params.id : req.params.id,
    })

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' })
    }

    res.json({ success: true, invoice })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @POST /api/invoices
export const createInvoice = async (req, res) => {
  try {
    // Auto generate invoice number
    const user = await User.findById(req.user._id)
    const invoiceNumber = `${user.invoicePrefix}${String(user.nextInvoiceNumber).padStart(4, '0')}`

    // Increment user invoice counter
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { nextInvoiceNumber: 1 }
    })

    const invoice = await Invoice.create({
      ...req.body,
      userId: req.user._id,
      invoiceNumber: req.body.invoiceNumber || invoiceNumber,
    })

    res.status(201).json({ success: true, invoice })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @PUT /api/invoices/:id
export const updateInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    )

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' })
    }

    res.json({ success: true, invoice })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @DELETE /api/invoices/:id
export const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    })

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' })
    }

    res.json({ success: true, message: 'Invoice deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @PATCH /api/invoices/:id/status
export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    const invoice = await Invoice.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { status },
      { new: true }
    )

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' })
    }

    res.json({ success: true, invoice })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}