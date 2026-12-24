import type React from 'react'
import { clsx } from 'clsx'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import styles from './button.module.scss'

type ButtonProps = {
  children: React.ReactNode
  href: string
  icon?: IconDefinition
  id?: string
  isDownload?: boolean
  isInverse?: boolean
  isPrimary?: boolean
  target?: '_blank'
}

export const Button = ({
  children,
  href,
  icon,
  id,
  isDownload = false,
  isInverse = false,
  isPrimary = false,
  target
}: ButtonProps) => {
  return (
    <a
      href={href}
      rel={target ? 'noreferrer noopener' : ''}
      target={target ?? ''}
      className={clsx(
        styles.button,
        isPrimary && styles.primary,
        isInverse && styles.inverse
      )}
      download={isDownload}
      id={id}
    >
      {icon ? <FontAwesomeIcon icon={icon} /> : null}
      {children}
    </a>
  )
}
