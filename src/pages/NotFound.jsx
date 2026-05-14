import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <section className="container-shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <SEO title="404" description="Page not found." />
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-skybrand">404</p>
      <h1 className="mt-4 font-serif text-5xl font-bold">This page wandered off.</h1>
      <p className="mt-4 max-w-md text-zinc-600 dark:text-zinc-300">The story you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn-primary mt-8">
        Back home
      </Link>
    </section>
  );
}
