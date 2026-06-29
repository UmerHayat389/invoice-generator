import Client from '../models/Client.js'

// @GET /api/clients
export const getClients = async (req, res) => {
  try {
    const clients = await Client.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json({ success: true, clients })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @POST /api/clients
export const createClient = async (req, res) => {
  try {
    const exists = await Client.findOne({
      userId: req.user._id,
      email: req.body.email,
    })

    if (exists) {
      return res.status(400).json({ message: 'Client with this email already exists' })
    }

    const client = await Client.create({
      ...req.body,
      userId: req.user._id,
    })

    res.status(201).json({ success: true, client })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @PUT /api/clients/:id
export const updateClient = async (req, res) => {
  try {
    const client = await Client.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true }
    )

    if (!client) {
      return res.status(404).json({ message: 'Client not found' })
    }

    res.json({ success: true, client })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// @DELETE /api/clients/:id
export const deleteClient = async (req, res) => {
  try {
    const client = await Client.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    })

    if (!client) {
      return res.status(404).json({ message: 'Client not found' })
    }

    res.json({ success: true, message: 'Client deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}