'use client'

import ReactDOM from 'react-dom'
import { useLinkStatus } from 'next/link'
import styles from './link-progress.module.scss'

export const LinkProgress = () => {
  const { pending } = useLinkStatus()

  return pending
    ? ReactDOM.createPortal(<div className={styles.bar} />, document.body)
    : null
}
