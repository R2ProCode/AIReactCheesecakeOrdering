import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, dateLabel, money } from '../api';
import type { Order } from '../types';
import { Icon } from '../components/Icon';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    api.orders().then(data => { if (active) setOrders(data); })
      .catch(() => { if (active) setError('Could not load orders. Please try again.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [retry]);
  return <div className="page-width content-page">
    <div className="page-heading heading-with-action">
      <div><div className="eyebrow"><span className="eyebrow-line"/> ORDER BOOK</div><h1>View orders</h1><p>Review your cheesecake orders and delivery details.</p></div>
      <Link className="primary-button" to="/order">Create an order <Icon name="arrow"/></Link>
    </div>
    {loading ? <div className="loading"><span className="spinner"/> Loading orders…</div> :
      error ? <div className="error-message" role="alert">{error} <button className="small-button" onClick={() => setRetry(x => x + 1)}>Retry</button></div> :
      !orders.length ? <div className="empty-state"><span className="empty-icon"><Icon name="cake" size={32}/></span>
        <h2>No orders yet</h2><p>Your submitted cheesecakes will appear here.</p><Link className="primary-button" to="/order">Create your first order <Icon name="arrow"/></Link></div> :
      <div className="table-wrap"><table>
        <thead><tr><th>Customer</th><th>Base flavor</th><th>Toppings</th><th>Special requests</th><th>Qty</th><th>Delivery date</th><th>Total</th></tr></thead>
        <tbody>{orders.map(o => <tr key={o.id}>
          <td><Link className="customer-link" to={'/orders/' + o.id}>{o.customerName}<span>{o.email}</span></Link></td>
          <td>{o.baseFlavor}</td><td>{o.toppings.map(t => t.name).join(', ') || '—'}</td>
          <td>{o.specialRequests || '—'}</td><td>{o.quantity}</td><td className="nowrap">{dateLabel(o.deliveryDate)}</td>
          <td className="table-total">{money(o.total)}</td>
        </tr>)}</tbody>
      </table></div>}
  </div>;
}
