import type { Metadata } from 'next'
import { cacheLife } from 'next/cache'
import Image from 'next/image'
import { format, formatDistance } from 'date-fns'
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

const Blog = async () => {
  'use cache'
  cacheLife(ARTICLES_LIFETIME)

  const posts = await getArticles()
  const now = new Date()

  return (
    <div className={styles.blog__page}>
      <Title title="Blog" subtitle="What I write" />
      <div className={styles.blog__list}>
        {posts.map((post) => {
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
                    <div
                      className={styles.blog__article__cover}
                      style={
                        post.cover_image
                          ? { backgroundImage: `url(${post.cover_image})` }
                          : undefined
                      }
                    />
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
                            {format(
                              new Date(post.published_timestamp),
                              'd LLL yyy'
                            )}
                          </time>{' '}
                          (
                          {formatDistance(
                            new Date(post.published_timestamp),
                            now,
                            { addSuffix: true }
                          )}
                          )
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
