import Image from 'next/image'
import Link from 'next/link'
import { LinkProgress } from '~/components/LinkProgress/link-progress'
import { NavMenu } from './nav-menu'
import styles from './nav.module.scss'

export const Nav = () => {
  return (
    <nav className={styles.navigation} id="navbar">
      <div className="container flex-me flex-align">
        <Link href="/" scroll={false}>
          <Image
            width={50}
            height={70}
            preload
            src="/images/logo.png"
            alt="Logo Victor de la Fouchardière"
          />
          <LinkProgress />
        </Link>
        <NavMenu />
      </div>
    </nav>
  )
}
