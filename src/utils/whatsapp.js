export const WHATSAPP_NUMBER = '923185052449'

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function productQuoteMessage(product, qty = 1, sizes = []) {
  const name = typeof product === 'string' ? product : product?.name || 'Product'
  const lines = [`Hi AR Sports Islamabad! I'd like a quote for:\n${name}`]
  const sizeList = Array.isArray(sizes) ? sizes.filter(Boolean) : []
  // Quantity is per size when sizes are selected (the quote cart stores one
  // line per size, each with this quantity), otherwise a plain total.
  if (sizeList.length > 0) lines.push(`Quantity: ${qty} per size`)
  else if (qty > 1) lines.push(`Quantity: ${qty}`)
  if (sizeList.length > 0) lines.push(`Sizes requested: ${sizeList.join(', ')}`)
  lines.push('Please share the price and availability.')
  return lines.join('\n')
}

export function customizerMessage(design) {
  const lines = ['Hi AR Sports Islamabad! I designed a custom kit:']
  if (design?.sport) lines.push(`Sport: ${design.sport}`)
  if (design?.template) lines.push(`Template: ${design.template}`)
  if (design?.basedOn) lines.push(`Based on: ${design.basedOn}`)
  if (design?.colors) {
    lines.push('Colours:')
    const labels = {
      primary: 'Primary',
      secondary: 'Secondary',
      accent: 'Accent',
      sleeve: 'Sleeve',
      collar: 'Collar',
    }
    for (const [key, label] of Object.entries(labels)) {
      if (design.colors[key]) lines.push(`  ${label}: ${design.colors[key]}`)
    }
  }
  if (design?.teamName) lines.push(`Team name: ${design.teamName}`)
  if (design?.playerName) lines.push(`Player name: ${design.playerName}`)
  if (design?.playerNumber !== '' && design?.playerNumber !== null && design?.playerNumber !== undefined)
    lines.push(`Player number: ${design.playerNumber}`)
  if (design?.sizes?.length) lines.push(`Sizes: ${design.sizes.join(', ')}`)
  if (design?.quantity) lines.push(`Quantity: ${design.quantity}`)
  if (design?.teamLogo) lines.push('Team logo: uploaded — I will share it in this chat.')
  if (design?.sponsorLogo) lines.push('Sponsor logo: uploaded — I will share it in this chat.')
  if (design?.notes) lines.push(`Notes: ${design.notes}`)
  lines.push('Please share a quote.')
  return lines.join('\n')
}

export function bulkQuoteMessage(form, uploads = {}) {
  const lines = ['Hi AR Sports Islamabad! Bulk quote request:']
  if (form?.name) lines.push(`Name: ${form.name}`)
  if (form?.organization) lines.push(`Organization: ${form.organization}`)
  if (form?.email) lines.push(`Email: ${form.email}`)
  if (form?.whatsapp) lines.push(`WhatsApp: ${form.whatsapp}`)
  if (form?.country) lines.push(`Country: ${form.country}`)
  if (form?.sport) lines.push(`Sport: ${form.sport}`)
  if (form?.productType) lines.push(`Product type: ${form.productType}`)
  if (form?.items) lines.push(`Items: ${form.items}`)
  if (form?.quantity) lines.push(`Quantity: ${form.quantity}`)
  if (form?.sizeDetails) lines.push(`Size details: ${form.sizeDetails}`)
  if (form?.requirements) lines.push(`Custom design requirements: ${form.requirements}`)
  if (form?.notes) lines.push(`Notes: ${form.notes}`)
  if (uploads?.logoUploaded) lines.push('Team logo: uploaded — I will share it in this chat.')
  if (uploads?.designUploaded) lines.push('Reference design: uploaded — I will share it in this chat.')
  lines.push('Please share a quote.')
  return lines.join('\n')
}

export function quoteCartMessage(items) {
  const lines = ['Hi AR Sports Islamabad! I would like a quote for the following:']
  const list = Array.isArray(items) ? items : []
  list.forEach((item, i) => {
    const name = item?.name || item?.id || 'Product'
    let line = `${i + 1}. ${name} — Qty: ${item?.qty || 1}`
    if (item?.size) line += ` (Size: ${item.size})`
    lines.push(line)
  })
  lines.push('Please share the prices and availability.')
  return lines.join('\n')
}

export function contactMessage(form) {
  const lines = ['Hi AR Sports Islamabad!']
  if (form?.name) lines.push(`Name: ${form.name}`)
  if (form?.contact) lines.push(`Contact: ${form.contact}`)
  if (form?.subject) lines.push(`Subject: ${form.subject}`)
  if (form?.message) lines.push(`Message: ${form.message}`)
  return lines.join('\n')
}
