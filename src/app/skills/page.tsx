import type { Metadata } from 'next'
import Image from 'next/image'
import { clsx } from 'clsx'
import { Title } from '~/components/Title/title'
import { getToday } from '~/utils/today'
import styles from './skills.module.scss'

const languagesImgPath = '/images/languages'
const frameworksImgPath = '/images/frameworks'
const technosImgPath = '/images/technos'

const languages = [
  {
    img: `${languagesImgPath}/html-logo.png`,
    title: 'HTML',
    startedAt: Temporal.PlainDate.from('2015-02-01'),
    items: ['HTML5', 'Sémantique', 'SVG']
  },
  {
    img: `${languagesImgPath}/css-logo.png`,
    title: 'CSS',
    startedAt: Temporal.PlainDate.from('2015-02-01'),
    items: ['CSS3', 'Grid', 'SASS']
  },
  {
    img: `${languagesImgPath}/js-logo.png`,
    title: 'JS',
    startedAt: Temporal.PlainDate.from('2015-02-01'),
    items: ['ES15', 'JSX', 'Node']
  },
  {
    img: `${languagesImgPath}/ts-logo.png`,
    title: 'TS',
    startedAt: Temporal.PlainDate.from('2019-02-01'),
    items: ['ES15', 'TSX', 'Strict']
  }
]

const frameworks = [
  {
    img: `${frameworksImgPath}/vuejs-logo.png`,
    title: 'Vue',
    startedAt: Temporal.PlainDate.from('2017-08-01'),
    endedAt: Temporal.PlainDate.from('2020-09-01')
  },
  {
    img: `${frameworksImgPath}/react-logo.png`,
    title: 'React',
    startedAt: Temporal.PlainDate.from('2016-02-01')
  },
  {
    img: `${frameworksImgPath}/angular-logo.png`,
    title: 'Angular 5',
    startedAt: Temporal.PlainDate.from('2017-11-01'),
    endedAt: Temporal.PlainDate.from('2018-04-01')
  },
  {
    img: `${frameworksImgPath}/nextjs-logo.svg`,
    title: 'Next.js',
    startedAt: Temporal.PlainDate.from('2018-11-01')
  },
  {
    img: `${frameworksImgPath}/remix.svg`,
    title: 'Remix',
    startedAt: Temporal.PlainDate.from('2024-03-01')
  },
  {
    img: `${frameworksImgPath}/tanstack.png`,
    title: 'Tanstack start',
    startedAt: Temporal.PlainDate.from('2024-03-01')
  }
]

const technos = [
  {
    title: 'Git',
    type: 'Versioning',
    img: `${technosImgPath}/git-logo.svg`
  },
  {
    title: 'Visual Studio Code',
    type: 'Editor',
    img: `${technosImgPath}/visual-code-studio-logo.svg`
  },
  {
    title: 'MAC OS',
    type: 'OS',
    img: `${technosImgPath}/apple-logo.png`
  },
  {
    title: 'Photoshop',
    type: 'Design',
    img: `${technosImgPath}/photoshop-logo.png`
  },
  {
    title: 'Supermaven',
    type: 'AI Completion',
    img: `${technosImgPath}/supermaven.png`
  },
  {
    title: 'Vite',
    type: 'Bundler',
    img: `${technosImgPath}/vite-logo.svg`
  },
  {
    title: 'Oxlint',
    type: 'Linter',
    img: `${technosImgPath}/oxlint.svg`
  },
  {
    title: 'Prettier',
    type: 'Formatter',
    img: `${technosImgPath}/prettier.png`
  }
]

type FormatExperienceParams = {
  startedAt: Temporal.PlainDate
  endedAt: Temporal.PlainDate
}

const formatExperience = ({ startedAt, endedAt }: FormatExperienceParams) => {
  const { years, months } = startedAt.until(endedAt, { largestUnit: 'years' })

  if (years > 0) {
    return years > 1 ? `${years} years` : `${years} year`
  }

  return months > 1 ? `${months} months` : `${months} month`
}

type SkillTitleProps = {
  title: string
}

const SkillTitle = ({ title }: SkillTitleProps) => {
  return (
    <div className={styles.skill__container__title}>
      <h2 className={styles.skill__title}>{title}</h2>
    </div>
  )
}

type SkillSummaryProps = {
  img: string
  title: string
  note: string
}

const SkillSummary = ({ img, title, note }: SkillSummaryProps) => {
  return (
    <>
      <Image
        className={styles.skills__img}
        src={img}
        alt={title}
        title={title}
        width={40}
        height={40}
      />
      <h3 className={styles.skill__item__header__title}>{title}</h3>
      <span className={clsx(styles.skill__item__header__note, 'note')}>
        {note}
      </span>
    </>
  )
}

export const metadata: Metadata = {
  title: 'Skills of Victor de la Fouchardiere',
  description:
    'Discover the skills of Victor de la Fouchardiere, front-end developer. React, Vue, or even Angular are my preferences!',
  alternates: { canonical: '/skills/' }
}

const Skills = async () => {
  const today = Temporal.PlainDate.from(await getToday())

  return (
    <div className={styles.skills__page}>
      <Title title="Skills" subtitle="What I can do" />
      <div className={styles.skills__languages}>
        <SkillTitle title="Languages" />
        <ul className={styles.skills__list}>
          {languages.map((language) => {
            return (
              <li key={language.title}>
                <article className={styles.skill__item}>
                  <header className={styles.skill__item__header}>
                    <SkillSummary
                      img={language.img}
                      title={language.title}
                      note={`${formatExperience({ startedAt: language.startedAt, endedAt: today })} of experience`}
                    />
                  </header>
                  <footer className={styles.skill__item__footer}>
                    <ul className={styles.skill__item__footer__list}>
                      {language.items.map((item) => {
                        return <li key={item}>{item}</li>
                      })}
                    </ul>
                  </footer>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
      <div className={styles.skills__frameworks}>
        <SkillTitle title="Frontend Frameworks" />
        <ul className={styles.skills__list}>
          {frameworks.map((framework) => {
            return (
              <li key={framework.title}>
                <div className={styles.skill__item}>
                  <div className={styles.skill__item__header}>
                    <SkillSummary
                      img={framework.img}
                      title={framework.title}
                      note={`${formatExperience({ startedAt: framework.startedAt, endedAt: framework.endedAt ?? today })} of experience`}
                    />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
      <div className={styles.skills__technos}>
        <SkillTitle title="Technologies" />
        <ul className={styles.skills__list}>
          {technos.map((techno) => {
            return (
              <li key={techno.title}>
                <div className={styles.skill__item}>
                  <div className={styles.skill__item__header}>
                    <SkillSummary
                      img={techno.img}
                      title={techno.title}
                      note={techno.type}
                    />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default Skills
