import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found' }

const NotFound = () => {
  return <h3 style={{ padding: '20px 10px' }}>No content here.</h3>
}

export default NotFound
