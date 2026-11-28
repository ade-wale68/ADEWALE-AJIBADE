import { useRef, useState } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';

const portfolioItems = [
  {
    title: 'Finance',
    category: 'Web Development',
    image: 'project-1.jpg',
    description: 'A modern finance dashboard with analytics, income tracking and performance insights.',
  },
  {
    title: 'Orizon',
    category: 'Web Development',
    image: 'project-2.png',
    description: 'A responsive analytics platform with real-time chart rendering and data monitoring.',
  },
  {
    title: 'Fundo',
    category: 'Web Design',
    image: 'project-3.jpg',
    description: 'A clean real-estate UI design system featuring modern cards and responsive grids.',
  },
  {
    title: 'Brawlhalla',
    category: 'Applications',
    image: 'project-4.png',
    description: 'A gaming dashboard concept with player stats, leaderboards and battle pass UI.',
  },
  {
    title: 'DSM',
    category: 'Web Design',
    image: 'project-5.png',
    description: 'A product-focused landing page UI with bold typography and modular layout.',
  },
  {
    title: 'MetaSpark',
    category: 'Web Design',
    image: 'project-6.png',
    description: 'A futuristic UI system for AI content management and workflow optimization.',
  },
];

const categories = ['All', 'Web Design', 'Applications', 'Web Development'];

export default function Portfolio() {
  const [category, setCategory] = useState('All');
  const [project, setProject] = useState(null);
  const dialog = useRef(null);
  const visible = portfolioItems.filter(item => category === 'All' || item.category === category);

  function openProject(item) {
    setProject(item);
    dialog.current.showModal();
  }

  return (
    <section id="portfolio" className="work">
      <div className="work-head"><h2>Selected <em>work.</em></h2>
        <div className="filters" aria-label="Filter projects">{categories.map(name => (
          <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
        ))}</div>
      </div>
      <div className="grid">{visible.map(item => (
        <button className="project" key={item.title} onClick={() => openProject(item)}>
          <span className="thumb"><img src={'/assets/' + item.image} alt="" loading="lazy" /></span>
          <span className="project-label"><span><small>{item.category}</small><strong>{item.title}</strong></span><FiArrowUpRight /></span>
        </button>
      ))}</div>
      <dialog ref={dialog} aria-labelledby="project-title" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        {project && <article><button className="close" aria-label="Close project" onClick={() => dialog.current.close()}><FiX /></button>
          <img src={'/assets/' + project.image} alt={project.title + ' interface preview'} />
          <div><p className="meta">{project.category}</p><h2 id="project-title">{project.title}</h2><p>{project.description}</p></div></article>}
      </dialog>
    </section>
  );
}
