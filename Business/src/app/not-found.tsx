import { ButtonLink, Container } from '@/components/ui/primitives'

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-fg">Page not found</h1>
      <p className="mt-3 text-fg-2">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/services" variant="secondary">Explore services</ButtonLink>
      </div>
    </Container>
  )
}
