'use client'

import React from 'react'
import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import { clsx } from 'clsx'
import { LinkProgress } from '~/components/LinkProgress/link-progress'
import { PAGES } from '~/constants/site'
import styles from './nav.module.scss'

const BURGER_OVERLAP_IN_PX = 5

export const NavMenu = () => {
  const activeSegment = useSelectedLayoutSegment()
  const [isMenuOpened, setIsMenuOpened] = React.useState(false)
  const [previousSegment, setPreviousSegment] = React.useState(activeSegment)
  const listRef = React.useRef<HTMLUListElement>(null)
  const burgerRef = React.useRef<HTMLButtonElement>(null)

  const closeMenu = () => {
    setIsMenuOpened(false)
  }

  if (previousSegment !== activeSegment) {
    setPreviousSegment(activeSegment)
    setIsMenuOpened(false)
  }

  React.useLayoutEffect(() => {
    const list = listRef.current
    const burger = burgerRef.current

    if (!isMenuOpened || !list || !burger) {
      return
    }

    const translationX =
      list.offsetWidth / 2 - (burger.offsetWidth - BURGER_OVERLAP_IN_PX)
    burger.style.transform = `translateX(-${translationX}px)`

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpened(false)
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      burger.style.transform = 'translateX(0px)'
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isMenuOpened])

  return (
    <div>
      <button
        type="button"
        aria-label="Menu"
        ref={burgerRef}
        className={clsx(styles.nav_burger, isMenuOpened && styles.menu_opened)}
        onClick={() => {
          setIsMenuOpened((prevState) => {
            return !prevState
          })
        }}
      >
        <span />
      </button>
      <ul
        ref={listRef}
        className={clsx(
          styles.nav_links_list,
          isMenuOpened && styles.nav_links_list_active
        )}
      >
        {PAGES.map((page) => {
          return (
            <li key={page.name} className={styles.nav_links_list_item}>
              <Link
                href={page.href}
                scroll={false}
                onNavigate={closeMenu}
                className={clsx(
                  styles.nav_links_list_item_href,
                  page.segment === activeSegment && styles.active
                )}
              >
                <span>{page.name}</span>
                <LinkProgress />
              </Link>
            </li>
          )
        })}
      </ul>
      {isMenuOpened ? (
        <button
          type="button"
          className={styles.nav_overlay}
          onClick={closeMenu}
          aria-label="overlay"
        />
      ) : null}
    </div>
  )
}
