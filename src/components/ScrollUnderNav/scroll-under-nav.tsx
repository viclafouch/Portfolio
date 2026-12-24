'use client'

import React from 'react'
import { usePathname } from 'next/navigation'

const SCROLL_TOLERANCE_IN_PX = 20

const scrollMainUnderNav = () => {
  const nav = document.querySelector<HTMLElement>('#navbar')
  const main = document.querySelector('#main-app')

  if (!nav || !main) {
    return
  }

  const distanceFromNav = main.getBoundingClientRect().top - nav.offsetHeight

  if (distanceFromNav < SCROLL_TOLERANCE_IN_PX) {
    window.scrollBy(0, distanceFromNav)
  }
}

export const ScrollUnderNav = () => {
  const pathname = usePathname()
  const previousPathnameRef = React.useRef(pathname)

  React.useLayoutEffect(() => {
    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname
      scrollMainUnderNav()
    }
  }, [pathname])

  return null
}
