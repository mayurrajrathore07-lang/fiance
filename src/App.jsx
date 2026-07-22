import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/hero';
import Pricing from './components/pricing';
import Manage from './components/manage';
import Blog from './components/blog';
import About from './components/about';
import Contact from './components/contact';
import Footer from './components/footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <Hero />
        <Pricing />
        <Manage />
        <Blog />
        <About />
        <Contact />
        <Try />
      </main>

      <Footer />
    </div>
  );
}

export default App;
