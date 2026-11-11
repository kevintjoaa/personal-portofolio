import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <div className="container-custom py-24 text-center my-auto">
        <span className="section-label">404</span>
        <h1 className="section-title">Page Not Found</h1>
        <p className="hero-desc mx-auto mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link href="/" className="btn-dark">
          Back to Home
        </Link>
      </div>
      <Footer />
    </div>
  );
}

