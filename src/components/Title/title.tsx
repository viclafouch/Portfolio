import styles from './title.module.scss'

type TitleProps = {
  title: string
  subtitle: string
}

export const Title = ({ title, subtitle }: TitleProps) => {
  return (
    <div className={styles.container}>
      <h1 id="title" className={styles.title}>
        {title}
      </h1>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  )
}
