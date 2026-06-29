import express from 'express'
import {
  getInvoices,
  getInvoice,
  createInvoice,
  updateInvoice,
  deleteInvoice,
  updateStatus,
} from '../controllers/invoiceController.js'
import { sendInvoiceEmail } from '../controllers/emailController.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/',              protect, getInvoices)
router.get('/:id',           protect, getInvoice)
router.post('/',             protect, createInvoice)
router.put('/:id',           protect, updateInvoice)
router.delete('/:id',        protect, deleteInvoice)
router.patch('/:id/status',  protect, updateStatus)
router.post('/:id/send',     protect, sendInvoiceEmail)

export default router