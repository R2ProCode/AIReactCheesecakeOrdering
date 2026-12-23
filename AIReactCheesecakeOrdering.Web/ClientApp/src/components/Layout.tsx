import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icon';

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="site-shell">
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><Icon name="cake" size={25}/></span>
          <span>Cheesecake <strong>Factory</strong></span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu"/></button>
        <nav className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation">
          {[['/', 'Home'], ['/order', 'Order'], ['/orders', 'View orders']].map(([to, label]) =>
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
    <main>{children}</main>
    <footer className="site-footer"><span>Cheesecake Factory</span><span>Made to order, with care.</span></footer>
  </div>;
}
