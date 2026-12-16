import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="site-shell">
      <div className="topline"><span>BLACKBOX / ROBOTICS ARCHIVE</span><span className="system-state"><i /> SYSTEM ONLINE</span></div>
      <header className="site-header">
        <NavLink to="/" className="brand" aria-label="blackBox home">
          <span className="brand-mark">b<span>.</span></span>
          <span className="brand-copy"><strong>blackBox</strong><small>ROBOTICS ARCHIVE / 07</small></span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>HOME</NavLink>
          <NavLink to="/items">TOOLS</NavLink>
          <NavLink to="/about">ABOUT</NavLink>
        </nav>
        <div className="header-index">FACILITY <b>09</b></div>
      </header>
      <main><Outlet /></main>
      <footer className="site-footer">
        <div><span className="footer-brand">blackBox<span>.</span></span><p>An educational index of essential robotics tools and components.</p></div>
        <div className="footer-meta"><span>ARCHIVE STATUS: OPERATIONAL</span><span>© 2026 BLACKBOX RESEARCH</span></div>
      </footer>
    </div>
  );
}

export default Layout;