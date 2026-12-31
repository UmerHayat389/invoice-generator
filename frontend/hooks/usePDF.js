import { useCallback } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import toast from 'react-hot-toast'

const usePDF = () => {
  const downloadPDF = useCallback(async (elementId = 'invoice-preview', filename = 'invoice.pdf') => {
    const element = document.getElementById(elementId)
    if (!element) { toast.error('Preview not found'); return }
    const toastId = toast.loading('Generating PDF...')
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (doc) => {
          doc.querySelectorAll('*').forEach((el) => {
            const cs = window.getComputedStyle(el)
            if (cs.color.includes('oklch') || cs.color.includes('lab')) el.style.color = '#1f2937'
            if (cs.backgroundColor.includes('oklch') || cs.backgroundColor.includes('lab')) el.style.backgroundColor = '#ffffff'
            if (cs.borderColor.includes('oklch') || cs.borderColor.includes('lab')) el.style.borderColor = '#e5e7eb'
          })
        },
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const ratio = Math.min(pdfWidth / canvas.width, pdfHeight / canvas.height)
      const imgX = (pdfWidth - canvas.width * ratio) / 2
      pdf.addImage(imgData, 'PNG', imgX, 0, canvas.width * ratio, canvas.height * ratio)
      pdf.save(filename)
      toast.success('PDF downloaded!', { id: toastId })
    } catch (err) {
      toast.error('Failed to generate PDF', { id: toastId })
      console.error(err)
    }
  }, [])

  const printInvoice = useCallback((elementId = 'invoice-preview') => {
    const element = document.getElementById(elementId)
    if (!element) return
    const printWindow = window.open('', '_blank')
    printWindow.document.write('<html><head><title>Invoice</title><style>body{margin:0;padding:20px;font-family:sans-serif;}*{box-sizing:border-box;}</style></head><body>' + element.innerHTML + '</body></html>')
    printWindow.document.close()
    printWindow.print()
  }, [])

  return { downloadPDF, printInvoice }
}

export default usePDF