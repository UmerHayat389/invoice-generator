export const calcTotals = (items, taxRate, discount, discountType, shipping) => {
  const subtotal = items.reduce((s, i) => s + i.rate * i.quantity, 0)
  const discountAmt = discountType === 'percent'
    ? subtotal * (discount / 100)
    : Number(discount)
  const taxable = subtotal - discountAmt
  const taxAmount = taxable * (taxRate / 100)
  const total = taxable + taxAmount + Number(shipping)
  return { subtotal, discountAmt, taxAmount, total }
}

export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

export const calcBalanceDue = (total, amountPaid) => {
  return Math.max(0, total - amountPaid)
}