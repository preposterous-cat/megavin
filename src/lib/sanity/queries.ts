import { groq } from 'next-sanity'

export const heroQuery = groq`*[_type == "heroSection" && isActive == true][0]{
  headline,
  subheadline,
  backgroundImage,
  ctaPrimary,
  ctaSecondary,
  stats
}`

export const companyQuery = groq`*[_type == "company"][0]{
  name,
  brandName,
  tagline,
  logo,
  favicon,
  establishedYear,
  description,
  vision,
  mission,
  values
}`

export const productsQuery = groq`*[_type == "product" && isActive == true] | order(volumeMl asc, order asc){
  _id,
  name,
  slug,
  category,
  volume,
  volumeMl,
  packSize,
  sku,
  mainImage,
  gallery,
  description,
  features,
  priceRange,
  order
}`

export const productBySlugQuery = groq`*[_type == "product" && slug.current == $slug][0]{
  _id,
  name,
  slug,
  category,
  volume,
  volumeMl,
  packSize,
  sku,
  mainImage,
  gallery,
  description,
  features,
  priceRange
}`

export const certificationsQuery = groq`*[_type == "certification" && isActive == true] | order(order asc, category asc){
  _id,
  name,
  issuer,
  certificateNumber,
  logo,
  validFrom,
  validUntil,
  description,
  category
}`

export const factoriesQuery = groq`*[_type == "factory" && isActive == true] | order(isHeadOffice desc, name asc){
  _id,
  name,
  address,
  city,
  province,
  postalCode,
  phone,
  email,
  mapsUrl,
  coordinates,
  images,
  facilities,
  capacity,
  isHeadOffice
}`

export const milestonesQuery = groq`*[_type == "milestone" && isActive == true] | order(year desc){
  _id,
  year,
  title,
  description,
  image,
  type
}`

export const teamMembersQuery = groq`*[_type == "teamMember" && isActive == true] | order(order asc){
  _id,
  name,
  position,
  department,
  photo,
  bio,
  linkedin
}`

export const contactInfoQuery = groq`*[_type == "contactInfo" && isActive == true] | order(order asc){
  _id,
  label,
  address,
  phone,
  whatsapp,
  email,
  mapsUrl,
  businessHours,
  icon
}`

export const aboutSectionQuery = groq`*[_type == "aboutSection" && isActive == true][0]{
  title,
  subtitle,
  content,
  highlights,
  image
}`

export const galleryQuery = groq`*[_type == "gallery" && isActive == true] | order(order asc, date desc){
  _id,
  title,
  image,
  description,
  category,
  date,
  order
}`