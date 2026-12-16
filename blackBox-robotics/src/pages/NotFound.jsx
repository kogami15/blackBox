import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="page-wrap error-page">
      <div className="error-code">404<span> / BX</span></div>
      <div className="eyebrow">ARCHIVE ROUTING FAILURE</div>
      <h1>SIGNAL <em>LOST.</em></h1>
      <p>THE REQUESTED LOCATION DOES NOT EXIST IN THIS ARCHIVE.</p>
      <Link className="button button-primary" to="/">RETURN TO BASE <span>↗</span></Link>
    </section>
  );
}

export default NotFound;