import { type SchemaTypeDefinition } from 'sanity'
import { product } from './product'
import { company } from './company'
import { certification } from './certification'
import { factory } from './factory'
import { milestone } from './milestone'
import { teamMember } from './teamMember'
import { contactInfo } from './contactInfo'
import { heroSection } from './heroSection'
import { aboutSection } from './aboutSection'
import { gallery } from './gallery'
import { contactSubmission } from './contactSubmission'

export const schemaTypes: SchemaTypeDefinition[] = [
  product,
  company,
  certification,
  factory,
  milestone,
  teamMember,
  contactInfo,
  heroSection,
  aboutSection,
  gallery,
  contactSubmission,
]