import { cacheLife } from 'next/cache'
import { z } from 'zod'

const ARTICLES_URL = 'https://dev.to/api/articles?username=viclafouch'

const articlesSchema = z.array(
  z.looseObject({
    id: z.number(),
    url: z.string(),
    title: z.string(),
    description: z.string(),
    cover_image: z.string().nullable(),
    published_timestamp: z.string(),
    tag_list: z.array(z.string()),
    user: z.looseObject({
      name: z.string(),
      profile_image_90: z.string()
    })
  })
)

export const ARTICLES_LIFETIME = { revalidate: 1 }

export const getArticles = async () => {
  'use cache'
  cacheLife(ARTICLES_LIFETIME)

  const response = await fetch(ARTICLES_URL)
  const articles = articlesSchema.parse(await response.json())

  return articles.filter((article) => {
    return !article.tag_list.includes('discuss')
  })
}
