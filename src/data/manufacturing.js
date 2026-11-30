// Shared manufacturing steps — the single source for the 6 steps shown
// in the homepage Manufacturing section and the Manufacturing page.
// Descriptions are the fuller versions that previously lived on the
// Manufacturing page; the section's shorter wordings said the same thing
// with less detail. Titles and step numbers were identical in both
// places. No new copy was invented — every line was already on file.
// The homepage section renders number/title/description only; the page
// also renders the icon.
import {
  CheckCircle2,
  ClipboardCheck,
  Factory,
  MessageCircle,
  PackageCheck,
  PenTool,
} from 'lucide-react'

export const MANUFACTURING_STEPS = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Share Your Requirements',
    description:
      'Tell us what your team needs — sport, quantities, sizes and design ideas — on WhatsApp or at the store.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design and Quotation',
    description:
      'We prepare your design and a quotation, and share both with you on WhatsApp for your review.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Sample Approval',
    description:
      'Where a sample applies, you approve it before production goes ahead.',
  },
  {
    number: '04',
    icon: Factory,
    title: 'Production',
    description:
      'Your kits are produced as per the approved design and the agreed order.',
  },
  {
    number: '05',
    icon: ClipboardCheck,
    title: 'Quality Inspection',
    description:
      'Each order is checked before it is packed, so what you receive matches what was approved.',
  },
  {
    number: '06',
    icon: PackageCheck,
    title: 'Packaging and Delivery',
    description: 'Your order is packed and delivered as agreed on WhatsApp.',
  },
]
