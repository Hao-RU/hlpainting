import Navbar from './components/Navbar';
import Splash from './components/Splash';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import QuoteCta from './components/QuoteCta';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import RequestPage from './pages/RequestPage';
import { AreasPage, SuburbPage } from './pages/AreaPages';
import LangBanner from './components/LangBanner';
import { isRequestPage } from './lib/site';
import { currentBasePath } from './lib/i18n';
import { areaPageFor } from './lib/suburbs';

export default function App() {
  // The language prefix is taken off first, so /painters/chatswood and
  // /zh/painters/chatswood both land on the same page in their own language.
  const area = areaPageFor(currentBasePath());
  if (area) {
    return (
      <>
        <Navbar />
        {area.kind === 'areas' ? <AreasPage /> : <SuburbPage suburb={area.suburb} />}
        <Footer />
        <LangBanner />
      </>
    );
  }
  if (isRequestPage()) {
    return (
      <>
        <Navbar />
        <RequestPage />
        <Footer />
        <LangBanner />
      </>
    );
  }
  return (
    <>
      <Navbar />
      <Splash />
      <Hero />
      <Services />
      <Process />
      <Gallery />
      <Testimonials />
      <QuoteCta />
      <FAQ />
      <Footer />
      <LangBanner />
    </>
  );
}
