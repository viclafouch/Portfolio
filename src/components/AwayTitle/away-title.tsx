'use client'

import React from 'react'

const AWAY_TITLE = 'Back to me 😢'

export const AwayTitle = () => {
  React.useEffect(() => {
    let pageTitle = document.title

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pageTitle = document.title
        document.title = AWAY_TITLE
      } else if (document.title === AWAY_TITLE) {
        document.title = pageTitle
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return null
}
