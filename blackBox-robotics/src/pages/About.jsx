import Card from '../components/Card.jsx';

function About() {
  return (
    <section className="page-wrap about-page">
      <div className="page-kicker"><span>BLACKBOX / INFORMATION</span><span>DOCUMENT 009-A</span></div>
      <div className="eyebrow">03 / ABOUT THE ARCHIVE</div>
      <h1>BUILD<br /><em>WITH PURPOSE.</em></h1>
      <p className="about-lead">blackBox is an educational robotics archive built to introduce essential tools and components used to design, build, program, and maintain robots.</p>
      <div className="about-grid">
        <Card><div className="about-number">01</div><div className="eyebrow">PURPOSE</div><h2>A CLEARER<br />STARTING POINT.</h2><p>The archive introduces common tools and components found in robotics labs. Each record explains what a tool does and where it fits into practical robot-building work.</p></Card>
        <Card><div className="about-number">02</div><div className="eyebrow">COLLECTION</div><h2>EIGHT TOOLS.<br />MANY EXPERIMENTS.</h2><p>Explore equipment for robotic movement, sensing, control, power, mobility, and object manipulation.</p></Card>
        <Card><div className="about-number">03</div><div className="eyebrow">APPROACH</div><h2>LEARN BY<br />INSPECTION.</h2><p>Search the catalogue, open an equipment record, and review its practical use case. The interface is designed as a fictional research-facility archive.</p></Card>
      </div>
      <div className="about-bottom"><span>BLACKBOX / RESEARCH DIVISION</span><p>BUILT FOR LEARNING. DESIGNED FOR DISCOVERY.</p></div>
    </section>
  );
}

export default About;