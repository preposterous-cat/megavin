import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId } from './env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
})

export async function getClient(preview = false) {
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: !preview,
    token: preview ? process.env.SANITY_API_READ_TOKEN : undefined,
  })
}