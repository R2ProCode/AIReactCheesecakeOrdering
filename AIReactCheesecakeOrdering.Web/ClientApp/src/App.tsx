import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import OrderPage from './Pages/OrderPage';
import OrdersPage from './Pages/OrdersPage';
import OrderDetail from './Pages/OrderDetail';

export default function App() {
  return <Layout><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/order" element={<OrderPage/>}/>
    <Route path="/orders" element={<OrdersPage/>}/>
    <Route path="/orders/:id" element={<OrderDetail/>}/>
    <Route path="*" element={<div className="page-width content-page"><h1>Page not found</h1></div>}/>
  </Routes></Layout>;
}
