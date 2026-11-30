// Shared service list — the single source for the 9 services shown on
// the homepage CustomSportswear section and the CustomKits page.
// Descriptions and icons are the clearer of the two versions that
// previously lived in those files (all from CustomKits.jsx, except the
// icons for Volleyball Uniforms, Team Tracksuits and Bulk Team Orders,
// which keep the section's more literal icons: Volleyball, Layers and
// Package). No new copy was invented — every line was already on file.
import {
  Layers,
  Package,
  PenTool,
  Printer,
  Shirt,
  Tag,
  Trophy,
  Users,
  Volleyball,
} from 'lucide-react'

export const SERVICES = [
  {
    title: 'Custom Sublimation Printing',
    description:
      'Your team design printed onto sportswear — share your artwork and we will quote on WhatsApp.',
    icon: Printer,
    link: '/customizer',
  },
  {
    title: 'Custom Football Kits',
    description:
      'Match football jerseys and shorts made for your club, with your colours and names.',
    icon: Shirt,
    link: '/customizer',
  },
  {
    title: 'Custom Cricket Kits',
    description:
      'Cricket shirts and full club kits made for your team, in your colours.',
    icon: Trophy,
    link: '/customizer',
  },
  {
    title: 'Basketball Uniforms',
    description:
      'Basketball uniforms made to order for your team — design and quote on WhatsApp.',
    icon: Users,
    link: '/customizer',
  },
  {
    title: 'Volleyball Uniforms',
    description:
      'Volleyball uniforms made to order for your team — design and quote on WhatsApp.',
    icon: Volleyball,
    link: '/customizer',
  },
  {
    title: 'Team Tracksuits',
    description:
      'Matching team tracksuits for squads travelling and training together.',
    icon: Layers,
    link: '/customizer',
  },
  {
    title: 'Custom Logos',
    description:
      'Your club or team logo added to kits and sportswear — send your logo file with your enquiry.',
    icon: PenTool,
    link: '/customizer',
  },
  {
    title: 'Sportswear Branding',
    description:
      'Team names, player names and sponsor-style branding on your sportswear.',
    icon: Tag,
    link: '/customizer',
  },
  {
    title: 'Bulk Team Orders',
    description:
      'Matching kits for whole squads, clubs and academies — one quotation for the full order.',
    icon: Package,
    link: '/teamwear',
  },
]
