export const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const formatShortDate = (date) => {
  if (!date) return ''
  return new Date(date).toISOString().split('T')[0]
}

export const formatNumber = (num, decimals = 2) => {
  return Number(num || 0).toFixed(decimals)
}

export const generateInvoiceNumber = (prefix = 'INV', num = 1) => {
  return `${prefix}-${String(num).padStart(4, '0')}`
}

export const getStatusColor = (status) => {
  const colors = {
    draft:   { bg: 'bg-gray-100',   text: 'text-gray-600',   dot: 'bg-gray-400'   },
    sent:    { bg: 'bg-blue-100',   text: 'text-blue-600',   dot: 'bg-blue-500'   },
    paid:    { bg: 'bg-green-100',  text: 'text-green-600',  dot: 'bg-green-500'  },
    overdue: { bg: 'bg-red-100',    text: 'text-red-600',    dot: 'bg-red-500'    },
  }
  return colors[status] || colors.draft
}