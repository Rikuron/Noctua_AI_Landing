import { createFileRoute } from '@tanstack/react-router';
import { Header } from '../sections/header';
import { Hero } from '../sections/hero';
import { History } from '../sections/history';
import { Developers } from '../sections/developers';
import { Footer } from '../sections/footer';

export const Route = createFileRoute('/')({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="bg-gray-100 font-sans text-gray-800">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* History Section */}
      <History />

      {/* Developers Section */}
      <Developers />

      {/* Footer */}
      <Footer />
    </div>
  );
}