import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, money } from '../api';
import type { BaseFlavor } from '../types';
import { Icon } from '../components/Icon';

export default function Home() {
  const [flavors, setFlavors] = useState<BaseFlavor[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    api.flavors().then(data => { if (active) setFlavors(data); })
      .catch(() => { if (active) setError('The flavor menu could not be loaded. Please refresh to try again.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return <div className="page-width home-page">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> THE CHEESECAKE FACTORY</div>
        <h1>Cheesecake,<br/><em>your way.</em></h1>
        <p>Choose your favorite base, add the toppings you love, and make every bite your own.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/order">Create an order <Icon name="arrow"/></Link>
          <Link className="text-link" to="/orders">View orders <Icon name="arrow" size={17}/></Link>
        </div>
      </div>
      <div className="hero-photo">
        <img src="/assets/flavors/classic.jpg" alt="A slice of classic cheesecake on a dark plate"/>
        <div className="photo-caption"><span className="caption-dot"/> Classic cheesecake</div>
      </div>
    </section>
    <section className="menu-section">
      <div className="section-heading">
        <div><div className="eyebrow"><span className="eyebrow-line"/> THE MENU</div><h2>Meet the flavors</h2></div>
        <p>Four delicious bases. Endless combinations.</p>
      </div>
      {loading && <div className="loading"><span className="spinner"/> Loading flavors…</div>}
      {error && <p className="error-message" role="alert">{error}</p>}
      <div className="flavor-grid">{flavors.map((flavor, index) =>
        <Link className="flavor-card" key={flavor.id} to={'/order?flavor=' + flavor.id}>
          <div className="flavor-photo"><img src={flavor.imageUrl} alt={flavor.name + ' cheesecake'}/><span className="flavor-number">0{index + 1}</span></div>
          <div className="flavor-info"><div><h3>{flavor.name}</h3><span>Base flavor · {money(flavor.price)}</span></div><span className="card-arrow"><Icon name="arrow"/></span></div>
        </Link>)}</div>
    </section>
  </div>;
}
