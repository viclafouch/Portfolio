import type { Metadata, Viewport } from 'next'
import { ABeeZee, Karma } from 'next/font/google'
import { clsx } from 'clsx'
import { GoogleAnalytics } from '@next/third-parties/google'
import { IS_PRODUCTION } from '~/env'
import { AwayTitle } from '~/components/AwayTitle/away-title'
import { Footer } from '~/components/Footer/footer'
import { Header } from '~/components/Header/header'
import { Heading } from '~/components/Heading/heading'
import { Nav } from '~/components/Nav/nav'
import { ScrollUnderNav } from '~/components/ScrollUnderNav/scroll-under-nav'
import { GA_TRACKING_ID } from '~/constants/analytics'
import { SITE_URL } from '~/constants/site'
import '@fortawesome/fontawesome-svg-core/styles.css'
import '~/scss/reset.css'
import '~/scss/app.scss'

const abeezee = ABeeZee({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-abeezee'
})

const karma = Karma({
  weight: '500',
  subsets: ['latin'],
  variable: '--font-karma'
})

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  appleWebApp: { capable: true, statusBarStyle: 'default' },
  openGraph: {
    type: 'website',
    title: 'Portfolio of Victor de la Fouchardiere',
    description:
      'Need a web developer? Discover the profile of Victor de la Fouchardiere',
    url: '/',
    siteName: 'Victor de la Fouchardière | Portfolio'
  },
  twitter: {
    card: 'summary',
    creator: '@TrustedSheriff',
    title: 'Portfolio of Victor de la Fouchardiere',
    description: 'Need a web developer?',
    images: '/victordelafouchardiere.jpg'
  },
  facebook: { appId: '124333614845929' },
  verification: { google: '7_XZ1bK94NNQLjHFdKXCa9FjsNaOZGx76uQgQzDPIIw' }
}

export const viewport: Viewport = { themeColor: '#f6f6f6' }

export const ensureStatic = 'navigation'

type RootLayoutProps = LayoutProps<'/'>

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en" className={clsx(abeezee.variable, karma.variable)}>
      <body>
        <Header />
        <Nav />
        <Heading />
        <main className="container" id="main-app">
          {children}
        </main>
        <Footer />
        <ScrollUnderNav />
        <AwayTitle />
      </body>
      {IS_PRODUCTION ? <GoogleAnalytics gaId={GA_TRACKING_ID} /> : null}
    </html>
  )
}

export default RootLayout
