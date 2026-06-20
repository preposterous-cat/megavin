import { getHero, getProducts, getCertifications, getFactories, getAboutSection, getCompany, getMilestones, getContactInfo, getGallery } from './api'

export async function fetchHomePage() {
  const [hero, products, aboutSection, certifications, factories, gallery] = await Promise.all([
    getHero(),
    getProducts(),
    getAboutSection(),
    getCertifications(),
    getFactories(),
    getGallery(),
  ])
  return { hero, products, aboutSection, certifications, factories, gallery }
}

export async function fetchProductsPage() {
  const products = await getProducts()
  return { products }
}

export async function fetchAboutPage() {
  const [company, aboutSection, milestones] = await Promise.all([
    getCompany(),
    getAboutSection(),
    getMilestones(),
  ])
  return { company, aboutSection, milestones }
}

export async function fetchCertificationsPage() {
  const certifications = await getCertifications()
  return { certifications }
}

export async function fetchFactoriesPage() {
  const [factories, contactInfo] = await Promise.all([
    getFactories(),
    getContactInfo(),
  ])
  return { factories, contactInfo }
}

export async function fetchGalleryPage() {
  const gallery = await getGallery()
  return { gallery }
}
