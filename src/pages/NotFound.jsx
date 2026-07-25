import { Compass } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." path="/404" />
      <section className="section-pad">
        <div className="container-nexora flex flex-col items-center text-center gap-5 py-20">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/10 text-primary-600 dark:text-accent-400">
            <Compass size={28} aria-hidden="true" />
          </span>
          <p className="font-mono text-sm uppercase tracking-widest text-ink-400">404</p>
          <h1 className="text-3xl sm:text-4xl">This page took a wrong turn</h1>
          <p className="max-w-md text-ink-400 dark:text-ink-300">
            The page you're looking for doesn't exist or may have moved. Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button to="/">Back to home</Button>
            <Button to="/contact" variant="secondary">Contact us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
