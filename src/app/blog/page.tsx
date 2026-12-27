import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import Image from 'next/image'
import { Title } from '~/components/Title/title'
import { ARTICLES_LIFETIME, getArticles } from '~/utils/devto'
import styles from './blog.module.scss'

export const generateMetadata = async (): Promise<Metadata> => {
  const posts = await getArticles()

  return {
    title: 'Blog of Victor de la Fouchardiere',
    description: `Discover the ${posts.length} blog articles written by Victor de la Fouchardière about Javascript, UX design, HTML, etc...`,
    alternates: { canonical: '/blog/' }
  }
}

const COVER_SIZES = '(min-width: 768px) 300px, (min-width: 576px) 50vw, 100vw'

const relativeTime = new Intl.RelativeTimeFormat('en-GB')

const formatAge = (publishedAt: Temporal.PlainDate) => {
  const { years, months, days } = publishedAt.until(
    Temporal.Now.plainDateISO('UTC'),
    { largestUnit: 'years' }
  )

  if (years > 0) {
    return relativeTime.format(-years, 'year')
  }

  if (months > 0) {
    return relativeTime.format(-months, 'month')
  }

  return days > 0 ? relativeTime.format(-days, 'day') : 'today'
}

const Blog = async () => {
  'use cache'
  cacheLife(ARTICLES_LIFETIME)

  const posts = await getArticles()

  return (
    <div className={styles.blog__page}>
      <Title title="Blog" subtitle="What I write" />
      <div className={styles.blog__list}>
        {posts.map((post) => {
          const publishedAt = Temporal.Instant.from(post.published_timestamp)
            .toZonedDateTimeISO('UTC')
            .toPlainDate()

          return (
            <article
              key={post.id}
              className={styles.blog__list__item}
              data-id={post.id}
            >
              <div role="presentation">
                <div className={styles.blog__article__top}>
                  <a href={post.url} target="_blank" rel="noreferrer">
                    <Image
                      src="/images/devto.webp"
                      className={styles.source__url}
                      alt="Dev.to"
                      width={30}
                      height={30}
                      loading="lazy"
                    />
                    <div className={styles.blog__article__cover}>
                      {post.cover_image ? (
                        <Image
                          src={post.cover_image}
                          alt=""
                          fill
                          sizes={COVER_SIZES}
                        />
                      ) : null}
                    </div>
                  </a>
                </div>
                <div className={styles.blog__article__body}>
                  <div className={styles.blog__article__top__metas}>
                    <h3 className={styles.body__article__title}>
                      <a href={post.url} target="_blank" rel="noreferrer">
                        {post.title}
                      </a>
                    </h3>
                    <p className={styles.blog__article__description}>
                      {post.description}
                    </p>
                  </div>
                  <div className={styles.blog__article__bottom__metas}>
                    <ul className={styles.blog__list__tags}>
                      {post.tag_list.map((tag) => {
                        return <li key={tag}>#{tag}</li>
                      })}
                    </ul>
                    <div className={styles.blog__user__meta}>
                      <a
                        href="https://dev.to/viclafouch"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Image
                          className={styles.blog__author__pic}
                          src={post.user.profile_image_90}
                          alt={post.user.name}
                          height={38}
                          width={38}
                        />
                      </a>
                      <div className={styles.meta__texts}>
                        <span className={styles.meta__author__name}>
                          {post.user.name}
                        </span>
                        <a
                          className={styles.meta__author__date}
                          href={post.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <time>
                            {publishedAt.toLocaleString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </time>{' '}
                          ({formatAge(publishedAt)})
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default Blog
