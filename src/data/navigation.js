// Shared Sportswear navigation groups — used by both the desktop
// MegaMenu ("Categories" dropdown) and the MobileDrawer so the two
// stay in sync.

export const SPORTSWEAR_GROUPS = [
  {
    label: 'Football',
    links: [
      { label: 'Football Jerseys', to: '/shop/football?subcategory=Football Kits' },
      { label: 'Football Shorts', to: '/shop/football?q=Shorts' },
      { label: 'Football Kits', to: '/shop/football' },
    ],
  },
  {
    label: 'Cricket',
    links: [
      { label: 'Cricket Jerseys', to: '/shop/cricket?subcategory=Cricket Apparel' },
      { label: 'Cricket Kits', to: '/shop/cricket?subcategory=Complete Kits' },
      { label: 'Cricket Trousers', to: '/shop/cricket?q=Trousers' },
      { label: 'Cricket Teamwear', to: '/shop/cricket' },
    ],
  },
  {
    label: 'Other Sports',
    links: [
      { label: 'Basketball', to: '/customizer?sport=basketball' },
      { label: 'Volleyball', to: '/customizer?sport=volleyball' },
      { label: 'Badminton', to: '/shop/badminton' },
      { label: 'Baseball', to: '/customizer?sport=baseball' },
      { label: 'Martial Arts', to: '/customizer?sport=martial-arts' },
    ],
  },
  {
    label: 'Clothing',
    links: [
      { label: 'Tracksuits', to: '/custom-kits' },
      { label: 'Hoodies', to: '/custom-kits' },
      { label: 'Sports T-shirts', to: '/custom-kits' },
      { label: 'Training Wear', to: '/custom-kits' },
    ],
  },
]

// Pages that left the top nav but stay reachable — shown in the mega
// menu's "More" strip, the mobile drawer, and the footer.
export const MORE_LINKS = [
  { label: 'Teamwear', to: '/teamwear' },
  { label: 'Manufacturing', to: '/manufacturing' },
]
