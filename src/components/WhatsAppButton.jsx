import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'

function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hi AR Sports Islamabad! I have a question about your sportswear.',
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with AR Sports on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-primary text-white shadow-lg shadow-black/30 transition-all hover:scale-105 hover:bg-primary-hover"
    >
      <MessageCircle size={26} />
    </a>
  )
}

export default WhatsAppButton
