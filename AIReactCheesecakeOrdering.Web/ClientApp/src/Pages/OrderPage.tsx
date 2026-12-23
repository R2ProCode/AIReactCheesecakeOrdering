import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api, dateLabel, localToday, money } from '../api';
import type { BaseFlavor, Topping } from '../types';
import { FlavorSelect } from '../components/FlavorSelect';
import { Icon } from '../components/Icon';

export default function OrderPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [flavors, setFlavors] = useState<BaseFlavor[]>([]);
  const [toppings, setToppings] = useState<Topping[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [flavorId, setFlavorId] = useState(0);
  const [toppingIds, setToppingIds] = useState<number[]>([]);
  const [special, setSpecial] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [delivery, setDelivery] = useState('');
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    Promise.all([api.flavors(), api.toppings()]).then(([f, t]) => {
      if (!active) return;
      setFlavors(f); setToppings(t);
      const initial = Number(params.get('flavor'));
      if (f.some(x => x.id === initial)) setFlavorId(initial);
    }).catch(() => { if (active) setError('Could not load the menu. Please try again.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [retry, params]);
  const flavor = flavors.find(f => f.id === flavorId);
  const chosen = toppings.filter(t => toppingIds.includes(t.id));
  const total = flavor ? (flavor.price + chosen.reduce((sum, t) => sum + t.price, 0)) * quantity : 0;
  const valid = !!(name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && flavor &&
    Number.isInteger(quantity) && quantity >= 1 && quantity <= 100 && delivery >= localToday());
  function toggle(id: number) {
    setToppingIds(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!valid || submitting) return;
    setSubmitting(true); setError('');
    try {
      const order = await api.create({ customerName: name.trim(), email: email.trim(), baseFlavorId: flavorId,
        toppingIds, specialRequests: special, quantity, deliveryDate: delivery });
      navigate('/orders/' + order.id, { state: { created: true } });
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to submit your order.'); }
    finally { setSubmitting(false); }
  }
  return <div className="page-width content-page">
    <div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> ORDER STUDIO</div>
      <h1>Build your cheesecake</h1><p>Choose a base and finish it with your favorite toppings.</p></div>
    {loading ? <div className="loading"><span className="spinner"/> Loading the menu…</div> :
      !flavors.length || !toppings.length ? <div className="error-message" role="alert">{error || 'The menu is unavailable.'} <button className="small-button" onClick={() => setRetry(x => x + 1)}>Retry</button></div> :
      <div className="order-layout">
        <form className="order-form" onSubmit={submit}>
          <section className="form-section">
            <div className="form-heading"><span className="step-number">01</span><div><h2>Your details</h2><p>Where should we send your order information?</p></div></div>
            <div className="field-grid">
              <label className="field">Name <span className="required">*</span><input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" maxLength={120} required autoComplete="name"/></label>
              <label className="field">Email <span className="required">*</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" maxLength={254} required autoComplete="email"/></label>
            </div>
          </section>
          <section className="form-section">
            <div className="form-heading"><span className="step-number">02</span><div><h2>Choose your base</h2><p>Type to search the available flavors.</p></div></div>
            <label className="field" htmlFor="base-flavor">Base flavor <span className="required">*</span></label>
            <FlavorSelect flavors={flavors} value={flavorId} onChange={setFlavorId}/>
          </section>
          <section className="form-section">
            <div className="form-heading"><span className="step-number">03</span><div><h2>Add toppings</h2><p>Optional · {money(toppings[0].price)} per topping, per cheesecake</p></div></div>
            <div className="topping-grid">{toppings.map(t => <label key={t.id} className={'topping-choice' + (toppingIds.includes(t.id) ? ' checked' : '')}>
              <input type="checkbox" checked={toppingIds.includes(t.id)} onChange={() => toggle(t.id)}/><span>{t.name}</span>
            </label>)}</div>
          </section>
          <section className="form-section">
            <div className="form-heading"><span className="step-number">04</span><div><h2>Delivery details</h2><p>Tell us when you’d like your cheesecake.</p></div></div>
            <label className="field">Special requests <span className="optional">Optional</span>
              <textarea value={special} onChange={e => setSpecial(e.target.value)} placeholder="Anything else we should know?" maxLength={2000} rows={3}/></label>
            <div className="field-grid delivery-fields">
              <label className="field">Quantity <span className="required">*</span><input type="number" min={1} max={100} step={1} required value={quantity || ''} onChange={e => setQuantity(Number(e.target.value))}/></label>
              <label className="field">Delivery date <span className="required">*</span><input type="date" min={localToday()} required value={delivery} onChange={e => setDelivery(e.target.value)}/></label>
            </div>
          </section>
          {error && <p className="error-message" role="alert">{error}</p>}
          <div className="submit-row"><span>* Required fields</span><button className="primary-button" disabled={!valid || submitting} type="submit">
            {submitting ? <><span className="spinner"/> Submitting…</> : <>Submit order <Icon name="arrow"/></>}</button></div>
        </form>
        <aside className="preview-card">
          <div className="preview-image"><img src={flavor?.imageUrl ?? '/assets/flavors/classic.jpg'} alt={flavor ? flavor.name + ' cheesecake' : 'Classic cheesecake inspiration'}/>
            <span className="preview-badge"><Icon name="sparkle" size={15}/> Live preview</span></div>
          <div className="preview-body">
            <div className="eyebrow"><span className="eyebrow-line"/> YOUR ORDER</div>
            <h2>Your Custom Cheesecake</h2>
            <dl className="summary-list">
              {name.trim() && <div><dt>Customer</dt><dd>{name.trim()}</dd></div>}
              {email.trim() && <div><dt>Email</dt><dd>{email.trim()}</dd></div>}
              <div><dt>Base</dt><dd>{flavor?.name ?? 'Choose…'}</dd></div>
              <div><dt>Toppings</dt><dd>{chosen.length ? chosen.map(t => t.name).join(', ') : 'None selected'}</dd></div>
              <div><dt>Special requests</dt><dd>{special.trim() || 'None'}</dd></div>
              <div><dt>Quantity</dt><dd>{quantity || '—'}</dd></div>
              <div><dt>Delivery date</dt><dd>{dateLabel(delivery)}</dd></div>
            </dl>
            <div className="preview-total"><span>Total</span><strong aria-live="polite">{money(total)}</strong></div>
          </div>
        </aside>
      </div>}
  </div>;
}
