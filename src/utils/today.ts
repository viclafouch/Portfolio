import { cacheLife } from 'next/cache'

const ONE_DAY_IN_SECONDS = 86_400

export const getToday = async () => {
  'use cache'
  cacheLife({ revalidate: ONE_DAY_IN_SECONDS })

  return Temporal.Now.plainDateISO('UTC').toString()
}
