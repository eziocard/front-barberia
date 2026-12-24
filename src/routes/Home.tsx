import Booking from "../components/home/Booking";
import Footer from "../components/home/Footer";
import Header from "../components/home/Header";
import Hero from "../components/home/Hero";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-bg text-ink">
      <Header />
      <Hero />
      <Booking />
      <Footer />
    </main>
  );
}
