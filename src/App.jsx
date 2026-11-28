import { useEffect, useState } from 'react';
import { SiGmail } from 'react-icons/si';
import { FiMoon, FiSun, FiPause, FiPlay, FiArrowDownRight, FiArrowUpRight, FiArrowUp } from 'react-icons/fi';
import { FaDiscord, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import Portfolio from './components/Portfolio';

const github = 'https://github.com/ade-wale68';
const linkedin = 'https://www.linkedin.com/in/adebayo-ajibade-702052248';
const profiles = [
  { name: 'LinkedIn', href: linkedin, Icon: FaLinkedin },
  { name: 'Discord', href: '', Icon: FaDiscord },
  { name: 'Gmail', href: '', Icon: SiGmail },
  { name: 'X', href: 'https://x.com/ajweb3_', Icon: FaXTwitter },
];

const stack = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Git', 'Vite', 'Tailwind CSS', 'Webpack', 'Bootstrap'];

const nameLines = ['ADEWALE', 'AJIBADE.'];
const nameLength = nameLines.join('').length;

function TypewriterName({ paused }) {
  const [count, setCount] = useState(nameLength);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    function restart() {
      clearTimeout(timer);
      if (paused || motion.matches) {
        setCount(nameLength);
        return;
      }
      let visible = 0;
      function type() {
        setCount(visible);
        const delay = visible === nameLength ? 4200 : visible === nameLines[0].length ? 280 : 120;
        visible = (visible + 1) % (nameLength + 1);
        timer = setTimeout(type, delay);
      }
      type();
    }
    restart();
    motion.addEventListener('change', restart);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener('change', restart);
    };
  }, [paused]);

  return <h1 aria-label="ADEWALE AJIBADE">{nameLines.map((line, index) => {
    const offset = index === 0 ? 0 : nameLines[0].length;
    const shown = Math.max(0, Math.min(line.length, count - offset));
    const Tag = index === 0 ? 'span' : 'em';
    return <span key={line} className="name-line" aria-hidden="true"><Tag>
      <span className={count >= offset && count <= offset + line.length && (index === 0 || shown > 0) ? 'typing cursor' : 'typing'}>{line.slice(0, shown).replace('.', '')}{shown === line.length && index === 1 && <span>.</span>}</span><span className="untyped">{line.slice(shown)}</span>
    </Tag></span>;
  })}</h1>;
}

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]').content = next === 'light' ? '#faf7ef' : '#151512';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch { /* Storage can be disabled. */ }
  }

  const [paused, setPaused] = useState(false);
  return (
    <div className="shell">
      <a className="skip" href="#portfolio">Skip to work</a>
      <header>
        <a className="brand" href="#hero" aria-label="ADEWALE AJIBADE home"><b>AA<span>.</span></b> ADEWALE AJIBADE</a>
        <nav aria-label="Main navigation"><a href="#portfolio">Work</a><a href="#about">About</a><a className="nav-contact" href="#contact">Contact <FiArrowUpRight /></a>
          <button className="theme-toggle" type="button" aria-label="Light mode" aria-pressed={theme === 'light'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme}>
            {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
        </nav>
      </header>
      <main>
        <section id="hero" className="hero" data-paused={paused}>
          <div className="intro">
            <p className="meta"><span className="line" />Full Stack Web Developer</p>
            <TypewriterName paused={paused} />
            <p className="lede">I build web apps from front to back in Lagos, Nigeria. My work spans dashboards, product sites, and interactive interfaces.</p>
            <a className="action" href="#portfolio">Explore my work <FiArrowDownRight /></a>
            <nav className="social-links" aria-label="Social profiles">
              {profiles.map(({ name, href, Icon }) => href ? (
                <a key={name} href={href} aria-label={name} title={name}>
                  <Icon aria-hidden="true" focusable="false" />
                </a>
              ) : (
                <span key={name} role="img" aria-label={name + ' (unavailable)'} title={name + ' (unavailable)'}>
                  <Icon aria-hidden="true" />
                </span>
              ))}
            </nav>
          </div>
          <figure><div className="portrait"><img src="/assets/overhead shot of use.png" alt="ADEWALE AJIBADE wearing sunglasses" fetchPriority="high" /></div><figcaption><span>ADEWALE AJIBADE</span><span>Lagos, NG</span><button className="motion-toggle" type="button" aria-label={paused ? 'Play hero animations' : 'Pause hero animations'} onClick={() => setPaused(!paused)}>{paused ? <FiPlay /> : <FiPause />}</button></figcaption></figure>
        </section>
        <Portfolio />
        <section id="about" className="about">
          <div><p className="meta">About me</p><h2>Behind the <em>work.</em></h2></div>
          <div><p className="bio">I’m DANIEL ADEWALE AJIBADE, a Full Stack Web Developer in Lagos. I enjoy the part where a design starts to feel real — a layout that fits a small screen, a chart you can read at a glance, or a button that responds just right.</p>
          <h3 className="meta" id="tech-stack">My toolkit</h3><ul className="stack">{stack.map(tool => <li key={tool}>{tool}</li>)}</ul></div>
        </section>
        <section className="contact" id="contact"><p className="meta">Get in touch</p><h2>Let’s build <em>something.</em></h2><a className="action" href={linkedin}>Connect on LinkedIn <FiArrowUpRight /></a></section>
      </main>
      <footer><span>© {new Date().getFullYear()} ADEWALE AJIBADE</span><a href={github}>GitHub <FiArrowUpRight /></a><a href="#hero">Back to top <FiArrowUp /></a></footer>
    </div>
  );
}
