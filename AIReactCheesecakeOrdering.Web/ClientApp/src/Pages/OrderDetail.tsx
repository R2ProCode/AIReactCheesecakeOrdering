import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { api, dateLabel, money } from '../api';
import type { Order } from '../types';
import { Icon } from '../components/Icon';

export default function OrderDetail() {
  const { id = '' } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setLoading(true); setError(''); setOrder(null);
    api.order(id).then(data => { if (active) setOrder(data); })
      .catch(() => { if (active) setError('This order could not be found or loaded.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  return <div className="page-width content-page">
    <Link className="text-link back-link" to="/orders"><Icon name="back" size={17}/> All orders</Link>
    <div className="page-heading"><div className="eyebrow"><span className="eyebrow-line"/> ORDER DETAILS</div>
      <h1>Order #{id}</h1><p>Cheesecake order summary.</p></div>
    {loading ? <div className="loading"><span className="spinner"/> Loading order…</div> :
      error ? <p className="error-message" role="alert">{error}</p> : order &&
      <div className="detail-layout">
        <div className="detail-panel">
          {location.state?.created && <div className="success-message" role="status"><Icon name="check"/> Your order has been submitted.</div>}
          <h2>Customer details</h2>
          <dl className="summary-list"><div><dt>Name</dt><dd>{order.customerName}</dd></div>
            <div><dt>Email</dt><dd>{order.email}</dd></div>
            <div><dt>Delivery date</dt><dd>{dateLabel(order.deliveryDate)}</dd></div></dl>
          <h2>Order details</h2>
          <dl className="summary-list"><div><dt>Base flavor</dt><dd>{order.baseFlavor}</dd></div>
            <div><dt>Toppings</dt><dd>{order.toppings.map(t => t.name).join(', ') || 'None selected'}</dd></div>
            <div><dt>Special requests</dt><dd>{order.specialRequests || 'None'}</dd></div>
            <div><dt>Quantity</dt><dd>{order.quantity}</dd></div></dl>
          <div className="preview-total"><span>Total</span><strong>{money(order.total)}</strong></div>
        </div>
        <div className="detail-photo"><img src={order.imageUrl} alt={order.baseFlavor + ' cheesecake'}/></div>
      </div>}
  </div>;
}
