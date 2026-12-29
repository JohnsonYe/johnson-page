import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Posts } from "./components/Posts";
import { Skills } from "./components/Skills";
import { Work } from "./components/Work";
import "./styles/site.css";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Posts />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
