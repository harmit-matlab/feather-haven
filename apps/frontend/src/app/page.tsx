import Image from 'next/image';
import { Button } from '@/components';
import { Footer } from '@/components/landing/Footer';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="fixed top-4 right-4 z-20">
        <ThemeToggle />
      </div>
      <section className="relative flex-1 flex items-center justify-center">
        <Image
          src="https://picsum.photos/seed/hero-section/1200/600"
          alt="Birds in their natural sanctuary habitat"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Bird Sanctuary
          </h1>
          <p className="mt-4 text-lg text-white/90 leading-relaxed">
            A peaceful haven where birds thrive and nature flourishes. Discover,
            learn, and help protect our feathered friends.
          </p>
          <Button
            size="lg"
            className="mt-8 cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Explore the Sanctuary
          </Button>
        </div>
      </section>
      <Footer />
    </div>
  );
}