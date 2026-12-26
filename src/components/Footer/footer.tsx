import { clsx } from 'clsx'
import { getToday } from '~/utils/today'
import styles from './footer.module.scss'

export const Footer = async () => {
  const { year } = Temporal.PlainDate.from(await getToday())

  return (
    <footer
      className={clsx(
        styles.footer,
        'flex-me flex-vertical flex-align flex-justify-center'
      )}
    >
      <p>&copy;{year} by Victor de la Fouchardiere</p>
      <p className="note">Developed with Next.js</p>
    </footer>
  )
}
