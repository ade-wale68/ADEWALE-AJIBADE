import { FiArrowDownRight, FiArrowUpRight, FiArrowUp } from 'react-icons/fi';
import Portfolio from './components/Portfolio';

const github = 'https://github.com/ade-wale68';
const linkedin = 'https://www.linkedin.com/in/adebayo-ajibade-702052248';
const stack = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Git', 'Vite', 'Tailwind CSS', 'Webpack', 'Bootstrap'];

export default function App() {
  return (
    <div className="shell">
      <a className="skip" href="#portfolio">Skip to work</a>
      <header>
        <a className="brand" href="#hero" aria-label="Adewale Ajibade home"><b>aa<span>.</span></b> Adewale Ajibade</a>
        <nav aria-label="Main navigation"><a href="#portfolio">Work</a><a href="#about">About</a><a className="nav-contact" href="#contact">Contact <FiArrowUpRight /></a></nav>
      </header>
      <main>
        <section id="hero" className="hero">
          <div className="intro">
            <p className="meta"><span className="line" />Frontend developer</p>
            <h1>Adewale<br/><em>Ajibade<span>.</span></em></h1>
            <p className="lede">I design and build for the web from Lagos, Nigeria. My work spans dashboards, product sites, and interactive interfaces.</p>
            <a className="action" href="#portfolio">Explore my work <FiArrowDownRight /></a>
          </div>
          <figure><div className="portrait"><img src="/assets/overhead shot of use.png" alt="Adewale Ajibade wearing sunglasses" fetchPriority="high" /></div><figcaption><span>Adewale Ajibade</span><span>Lagos, NG</span></figcaption></figure>
        </section>
        <Portfolio />
        <section id="about" className="about">
          <div><p className="meta">About me</p><h2>Behind the <em>work.</em></h2></div>
          <div><p className="bio">I’m Daniel Adewale Ajibade, a frontend developer in Lagos. I enjoy the part where a design starts to feel real — a layout that fits a small screen, a chart you can read at a glance, or a button that responds just right.</p>
          <h3 className="meta" id="tech-stack">My toolkit</h3><ul className="stack">{stack.map(tool => <li key={tool}>{tool}</li>)}</ul></div>
        </section>
        <section className="contact" id="contact"><p className="meta">Get in touch</p><h2>Let’s build <em>something.</em></h2><a className="action" href={linkedin}>Connect on LinkedIn <FiArrowUpRight /></a></section>
      </main>
      <footer><span>© {new Date().getFullYear()} Adewale Ajibade</span><a href={github}>GitHub <FiArrowUpRight /></a><a href="#hero">Back to top <FiArrowUp /></a></footer>
    </div>
  );
}
