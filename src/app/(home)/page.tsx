import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import Footer from '@/components/home/Footer';
import Navbar from '@/components/home/Navbar';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Stats />
      </main>
      <Footer />
    </div>
  );
}
