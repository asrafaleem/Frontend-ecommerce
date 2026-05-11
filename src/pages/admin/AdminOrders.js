import { useEffect, useState } from 'react';
import API from '../../api/axios';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => API.get('/orders/admin/all').then(res => setOrders(res.data));

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (orderId, status) => {
    await API.put(`/orders/admin/${orderId}/status`, { status });
    fetchOrders();
  };

  const statusColor = { PENDING:'orange', SHIPPED:'blue', DELIVERED:'green', CANCELLED:'red' };

  return (
    <div>
      <h2>Admin — All Orders</h2>
      {orders.map(order => (
        <div key={order.id} style={styles.card}>
          <div style={styles.header}>
            <span style={styles.orderId}>Order #{order.id} — {order.user?.name}</span>
            <span style={{ ...styles.badge, background: statusColor[order.status] || 'gray' }}>
              {order.status}
            </span>
          </div>
          <p style={styles.address}>📍 {order.shippingAddress}</p>

          {order.orderItems.map(item => (
            <div key={item.id} style={styles.item}>
              <span>{item.product.name}</span>
              <span>Qty: {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div style={styles.footer}>
            <span style={styles.total}>Total: ₹{order.totalAmount}</span>
            <select
              value={order.status}
              onChange={e => updateStatus(order.id, e.target.value)}
              style={styles.select}
            >
              <option>PENDING</option>
              <option>SHIPPED</option>
              <option>DELIVERED</option>
              <option>CANCELLED</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card:    { background:'white', padding:'20px', borderRadius:'8px', boxShadow:'0 2px 8px rgba(0,0,0,0.1)', marginBottom:'16px' },
  header:  { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'8px' },
  orderId: { fontWeight:'bold', fontSize:'15px' },
  badge:   { color:'white', padding:'4px 12px', borderRadius:'20px', fontSize:'12px' },
  address: { color:'#666', fontSize:'13px', marginBottom:'12px' },
  item:    { display:'flex', justifyContent:'space-between', padding:'6px 0', borderBottom:'1px solid #eee', fontSize:'14px' },
  footer:  { display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'12px' },
  total:   { fontWeight:'bold', color:'#e94560' },
  select:  { padding:'6px 12px', border:'1px solid #ddd', borderRadius:'4px', fontSize:'14px' },
};