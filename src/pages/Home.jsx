import Hero from '../sections/Hero.jsx'
import HowItWorks from '../sections/HowItWorks.jsx'
import Categories from '../sections/Categories.jsx'
import FeaturedCollections from '../sections/FeaturedCollections.jsx'
import FeaturedProducts from '../sections/FeaturedProducts.jsx'
import CustomSportswear from '../sections/CustomSportswear.jsx'
import Manufacturing from '../sections/Manufacturing.jsx'
import BrandStory from '../sections/BrandStory.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function Home() {
  useDocumentTitle('AR Sports Islamabad | Custom Sportswear, Sublimation Jerseys & Teamwear')
  return (
    <>
      <Hero />
      <HowItWorks />
      <Categories />
      <FeaturedCollections />
      <FeaturedProducts />
      <CustomSportswear />
      <Manufacturing />
      <BrandStory />
    </>
  )
}

export default Home
