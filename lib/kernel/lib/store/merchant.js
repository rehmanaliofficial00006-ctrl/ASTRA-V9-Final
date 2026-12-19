// Read-only views of the kernel store. Never expose stock contents on a card.
export function storeDB() {
  return global.kdb?.store || { products: {}, orders: {} }
}

export const STATUS = { done: 'Completed', pending: 'Pending', cancelled: 'Cancelled' }

export function available(product) {
  const stock = product.stock
  if (Array.isArray(stock)) return stock.length
  if (product.unlimited === true) return Infinity
  const count = Number(stock)
  return Number.isSafeInteger(count) && count > 0 ? count : 0
}

export function stockLabel(product) {
  const count = available(product)
  return count === Infinity ? 'Unlimited' : String(count)
}

export function deliveryLabel(product) {
  return product.auto === true || Array.isArray(product.stock) ? 'Automatic' : 'Manual'
}
