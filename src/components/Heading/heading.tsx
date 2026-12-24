import Image from 'next/image'
import Link from 'next/link'
import { faDownload } from '@fortawesome/free-solid-svg-icons'
import { Button } from '~/components/Button/button'
import { LinkProgress } from '~/components/LinkProgress/link-progress'
import styles from './heading.module.scss'

export const Heading = () => {
  return (
    <div className={styles.subheading}>
      <div className="container">
        <Link href="/" scroll={false}>
          <Image
            className={styles.subheading_logo}
            src="/images/logo.png"
            width={100}
            height={100}
            alt="Victor de la Fouchardiere Logo"
          />
          <LinkProgress />
        </Link>
        <span className={styles.subheading_title}>Need a web developer?</span>
        <p className={styles.subheading_subtitle}>
          Available to help you in the development of your project, I invite you
          to take a look below at the set of my references to get to know my
          profile better.
        </p>
        <Button
          href="/pdf/CV-Victor-de-la-Fouchardiere.pdf"
          icon={faDownload}
          isDownload
          id="download-cv"
          isPrimary
        >
          Download/Print CV
        </Button>
        <a
          className={styles.libutton}
          href="https://www.linkedin.com/comm/mynetwork/discovery-see-all?usecase=PEOPLE_FOLLOWS&followMember=victordelafouchardiere"
          target="_blank"
          rel="noreferrer"
        >
          Follow on LinkedIn
        </a>
      </div>
    </div>
  )
}
