import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import useInvoiceStore from '@/store/invoiceStore'
import { invoiceAPI } from '@/lib/api'
import toast from 'react-hot-toast'

const useInvoice = () => {
  const router = useRouter()
  const { invoice, resetInvoice: reset } = useInvoiceStore()

  const saveInvoice = useCallback(async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Please login to save invoices')
        router.push('/login')
        return
      }
      const res = await invoiceAPI.create(invoice)
      toast.success('Invoice saved successfully!')
      return res.data
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save invoice')
    }
  }, [invoice, router])

  const updateInvoice = useCallback(async (id) => {
    try {
      const res = await invoiceAPI.update(id, invoice)
      toast.success('Invoice updated!')
      return res.data
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update invoice')
    }
  }, [invoice])

  const deleteInvoice = useCallback(async (id) => {
    try {
      await invoiceAPI.delete(id)
      toast.success('Invoice deleted!')
    } catch (err) {
      toast.error('Failed to delete invoice')
    }
  }, [])

  const sendInvoiceEmail = useCallback(async (id) => {
    try {
      await invoiceAPI.sendEmail(id)
      toast.success('Invoice sent to client!')
    } catch (err) {
      toast.error('Failed to send email')
    }
  }, [])

  const loadInvoice = useCallback(async (id) => {
    try {
      const res = await invoiceAPI.getOne(id)
      return res.data
    } catch (err) {
      toast.error('Failed to load invoice')
    }
  }, [])

  return {
    invoice,
    saveInvoice,
    updateInvoice,
    deleteInvoice,
    sendInvoiceEmail,
    loadInvoice,
    reset,
  }
}

export default useInvoice
