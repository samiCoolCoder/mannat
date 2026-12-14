import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found — Mannat Insulation Engineering')
  return (
    <section className="flex min-h-screen items-center bg-navy">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container-mie relative text-center">
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-orange">Error 404</p>
        <h1 className="mt-6 font-display text-6xl font-bold text-white sm:text-8xl">
          Page not found
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base text-metal">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link to="/" className="btn-primary mt-10">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  )
}
