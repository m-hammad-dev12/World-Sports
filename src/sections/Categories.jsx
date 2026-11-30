import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import CategoryCard from '../components/CategoryCard.jsx'

const CATEGORIES = [
  {
    title: 'Football',
    link: '/shop/football',
    image: '/images/category-football.jpg',
    description: 'Match jerseys, kits and training wear — custom made for your club.',
  },
  {
    title: 'Cricket',
    link: '/shop/cricket',
    image: '/images/category-cricket.jpg',
    description: 'Sublimation shirts, trousers and complete club kits.',
  },
  {
    title: 'Basketball',
    link: '/customizer?sport=basketball',
    image: '/images/category-basketball.jpg',
    description: 'Custom uniforms designed for your squad — start in the kit designer.',
  },
  {
    title: 'Volleyball',
    link: '/customizer?sport=volleyball',
    image: '/images/category-volleyball.jpg',
    description: 'Custom teamwear for your volleyball squad.',
  },
  {
    title: 'Badminton',
    link: '/shop/badminton',
    image: '/images/category-badminton.jpg',
    description: 'Rackets, shuttles and court shoes.',
  },
  {
    title: 'Baseball',
    link: '/customizer?sport=baseball',
    image: '/images/category-baseball.jpg',
    description: 'Custom baseball teamwear — design your kit.',
  },
  {
    title: 'Tracksuits',
    link: '/custom-kits',
    image: '/images/category-tracksuits.jpg',
    description: 'Matching tracksuits for the whole team.',
  },
  {
    title: 'Custom Teamwear',
    link: '/customizer',
    image: '/images/category-custom-teamwear.jpg',
    description: 'Your colours, your crest, your identity.',
  },
]

function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Shop by Sport"
        title="Built for Every Sport"
        description="Discover sportswear designed for teams, athletes and organizations."
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {CATEGORIES.map((category) => (
          <CategoryCard
            key={category.title}
            title={category.title}
            link={category.link}
            image={category.image}
            description={category.description}
          />
        ))}
      </motion.div>
    </section>
  )
}

export default Categories
