import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'

// The blog listing now lives at the site root. This static page keeps old /blog/ links
// working on GitHub Pages, where server redirects are not available.
export const metadata = {
  title: 'Blog',
  alternates: { canonical: siteMetadata.siteUrl },
  robots: { index: false, follow: true },
}

export default function Page() {
  const home = `${process.env.BASE_PATH || ''}/`

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${home}`} />
      <p className="py-12 font-mono text-sm text-gray-500 dark:text-gray-400">
        <span className="text-primary-500">$</span> cd ~/blog → moved to{' '}
        <Link href="/" className="text-primary-600 dark:text-primary-400">
          /
        </Link>
      </p>
    </>
  )
}
