import Nav from "./components/Nav";
import Hero from "./components/Hero";
import FeatureStory from "./components/FeatureStory";
import WorkGrid from "./components/WorkGrid";
import NowBoard from "./components/NowBoard";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-cloud focus:px-5 focus:py-2.5 focus:shadow-soft"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <FeatureStory />
        <WorkGrid />
        <NowBoard />
        <About />
      </main>
      <Footer />
    </>
  );
}
