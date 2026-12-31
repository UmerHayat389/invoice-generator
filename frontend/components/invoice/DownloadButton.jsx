'use client'
import usePDF from '@/hooks/usePDF'
import useInvoice from '@/hooks/useInvoice'
import Button from '@/components/ui/Button'

export default function DownloadButton() {
  const { downloadPDF } = usePDF()
  const { saveInvoice } = useInvoice()

  return (
    <div className="flex flex-col sm:flex-row gap-3 pt-2">
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={() => downloadPDF('invoice-preview', 'invoice.pdf')}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        }
      >
        Download PDF
      </Button>

      <Button
        variant="secondary"
        size="lg"
        fullWidth
        onClick={saveInvoice}
        icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
        }
      >
        Save Invoice
      </Button>
    </div>
  )
}