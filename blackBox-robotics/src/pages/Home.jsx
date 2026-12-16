import { Link } from 'react-router-dom';
import items from '../data/items.js';
import ItemCard from '../components/ItemCard.jsx';

function Home() {
  const featuredItems = items.slice(0, 3);
  return (
    <>
      <section className="hero page-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> ROBOTICS TOOL INDEX / 07</div>
          <h1>TOOLS FOR THE<br /><em>ROBOTIC</em> FRONTIER<span className="orange-period">.</span></h1>
          <p className="hero-description">An indexed collection of essential tools for robotics design, development, assembly, programming, and experimentation.</p>
          <div className="hero-actions"><Link className="button button-primary" to="/items">EXPLORE ROBOTICS TOOLS <span>↗</span></Link><Link className="button button-quiet" to="/about">ABOUT THE ARCHIVE <span>→</span></Link></div>
          <div className="hero-data"><div><small>FACILITY</small><strong>09 / BX</strong></div><div><small>ARCHIVE STATUS</small><strong className="status-live">OPERATIONAL</strong></div><div><small>ROBOTICS TOOLS INDEXED</small><strong>08 UNITS</strong></div></div>
        </div>
        <div className="hero-visual" aria-label="Mars exploration rover photograph">
          <div className="visual-topline"><span>ROBOTICS LAB / FIELD SYSTEMS</span><span>FIG. 001</span></div>
          <img
            className="hero-rover-image"
            src="/images/mars-rover.webp"
            alt="Mars exploration rover operating on the Martian surface"
            loading="eager"
            fetchPriority="high"
          />
          <div className="visual-caption"><span>MARS EXPLORATION / ROVER SYSTEM</span><span>FIELD IMAGE · 001</span></div>
        </div>
      </section>
      <section className="archive-strip"><div className="page-wrap strip-inner"><span>FIELD NOTES / 001</span><p>DESIGN. BUILD. PROGRAM. EXPLORE.</p><span>BLACKBOX RESEARCH DIVISION</span></div></section>
      <section className="featured-section page-wrap">
        <div className="section-heading"><div><div className="eyebrow">01 / SELECTED RECORDS</div><h2>BUILD THE <em>FUTURE.</em></h2></div><Link className="text-link all-tools-link" to="/items">VIEW ALL 08 TOOLS <span>↗</span></Link></div>
        <div className="equipment-grid featured-grid">{featuredItems.map((item) => <ItemCard key={item.id} item={item} />)}</div>
      </section>
      <section className="home-note page-wrap"><div className="note-index">BX / NOTE 09.01</div><p>Every robot begins with the right components. <em>Know your tools.</em></p><Link to="/about">WHY THIS ARCHIVE EXISTS ↗</Link></section>
    </>
  );
}

export default Home;