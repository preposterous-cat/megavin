import { client } from './client'
import {
  heroQuery,
  companyQuery,
  productsQuery,
  productBySlugQuery,
  certificationsQuery,
  factoriesQuery,
  milestonesQuery,
  teamMembersQuery,
  contactInfoQuery,
  aboutSectionQuery,
  galleryQuery,
} from './queries'

export async function getHero() {
  return client.fetch(heroQuery)
}

export async function getCompany() {
  return client.fetch(companyQuery)
}

export async function getProducts() {
  return client.fetch(productsQuery)
}

export async function getProductBySlug(slug: string) {
  return client.fetch(productBySlugQuery, { slug })
}

export async function getCertifications() {
  return client.fetch(certificationsQuery)
}

export async function getFactories() {
  return client.fetch(factoriesQuery)
}

export async function getMilestones() {
  return client.fetch(milestonesQuery)
}

export async function getTeamMembers() {
  return client.fetch(teamMembersQuery)
}

export async function getContactInfo() {
  return client.fetch(contactInfoQuery)
}

export async function getAboutSection() {
  return client.fetch(aboutSectionQuery)
}

export async function getGallery() {
  return client.fetch(galleryQuery)
}