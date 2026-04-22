import { formatMoney } from './formatMoney'

/**
 * Build the Zalo message string from form state.
 * Format: {prefix}- {company} - {level} - {paid}/{total}  - @{tag} - {service} /{handler} - STK {stk}
 */
export function buildMessage({ prefix, company, level, paid, total, tag, service, handler, stk }) {
  const parts = []

  const paidStr = formatMoney(paid)
  const totalStr = formatMoney(total)

  const prefixPart = prefix ? `${prefix}-` : ''
  const companyPart = company || ''
  const levelPart = level || ''
  const amountPart = (paidStr && totalStr) ? `${paidStr}/${totalStr}` : ''
  const tagPart = tag ? `@${tag}` : ''
  const servicePart = service || ''
  const handlerPart = handler ? `/${handler}` : ''
  const stkPart = stk ? `STK ${stk}` : ''

  const serviceHandler = [servicePart, handlerPart].filter(Boolean).join(' ')

  const segments = [
    prefixPart ? `${prefixPart} ${companyPart}` : companyPart,
    levelPart,
    amountPart,
    tagPart,
    serviceHandler,
    stkPart,
  ].filter(Boolean)

  return segments.join(' - ')
}
