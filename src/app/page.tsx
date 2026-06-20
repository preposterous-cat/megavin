import { HeroSection } from '@/components/sections/HeroSection'
import { ProductShowcase } from '@/components/sections/ProductShowcase'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { CertificationBadges } from '@/components/sections/CertificationBadges'
import { GalleryPreview } from '@/components/sections/GalleryPreview'
import { FactoryPreview } from '@/components/sections/FactoryPreview'
import { CtaSection } from '@/components/sections/CtaSection'
import { fetchHomePage } from '@/lib/sanity/fetch'

export default async function HomePage() {
  const { hero, products, aboutSection, certifications, factories, gallery } = await fetchHomePage()

  return (
    <>
      <HeroSection hero={hero} />
      <ProductShowcase products={products} />
      <AboutPreview aboutSection={aboutSection} />
      <CertificationBadges certifications={certifications} />
      <GalleryPreview gallery={gallery} />
      <FactoryPreview factories={factories} />
      <CtaSection />
    </>
  )
}
