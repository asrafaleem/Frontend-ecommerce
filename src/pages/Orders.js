import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Orders() {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/orders/my')
      .then(res => setOrders(res.data))
      .finally(() => setLoading(false));
  }, []);

  const statusStyle = {
    PENDING:   { bg:'#fff8e6', color:'#b7791f' },
    SHIPPED:   { bg:'#e6f0ff', color:'#2b6cb0' },
    DELIVERED: { bg:'#e6f9ee', color:'#276749' },
    CANCELLED: { bg:'#fdecea', color:'#c0392b' },
  };

  if (loading) return <div style={styles.loading}>Loading your orders...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.pageTitle}>My Orders</h1>
        <p style={styles.pageSub}>{orders.length} {orders.length === 1 ? 'order' : 'orders'} placed</p>

        {orders.length === 0 ? (
          <div style={styles.empty}>
            <p style={{ fontSize:'64px', marginBottom:'16px' }}>📦</p>
            <h3 style={{ fontFamily:'var(--font-head)', fontSize:'24px', marginBottom:'8px' }}>No orders yet</h3>
            <p style={{ color:'var(--gray)', marginBottom:'24px' }}>Your order history will appear here</p>
            <button style={styles.shopBtn} onClick={() => navigate('/')}>Start Shopping</button>
          </div>
        ) : (
          <div style={styles.list}>
            {orders.map(order => {
              const s = statusStyle[order.status] || { bg:'#eee', color:'#555' };
              return (
                <div key={order.id} style={styles.card}>
                  {/* Order header */}
                  <div style={styles.cardHeader}>
                    <div>
                      <p style={styles.orderId}>Order #{order.id}</p>
                      <p style={styles.orderDate}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</p>
                    </div>
                    <span style={{ ...styles.badge, background: s.bg, color: s.color }}>
                      {order.status}
                    </span>
                  </div>

                  {/* Items */}
                  <div style={styles.items}>
                    {order.orderItems.map(item => (
                      <div key={item.id} style={styles.itemRow}>
                        <img
                          src={item.product?.imageUrl || 'https://via.placeholder.com/60'}
                          alt={item.product?.name}
                          style={styles.itemImg}
                        />
                        <div style={{ flex:1 }}>
                          <p style={styles.itemName}>{item.product?.name}</p>
                          <p style={styles.itemQty}>Qty: {item.quantity}</p>
                        </div>
                        <p style={styles.itemPrice}>₹{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div style={styles.cardFooter}>
                    <div>
                      <p style={styles.address}>📍 {order.shippingAddress}</p>
                    </div>
                    <div style={styles.totalBox}>
                      <p style={styles.totalLabel}>Total</p>
                      <p style={styles.totalAmt}>₹{order.totalAmount?.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page:       { minHeight:'100vh', background:'var(--bg)', padding:'40px 0' },
  loading:    { textAlign:'center', padding:'80px', color:'var(--gray)' },
  container:  { maxWidth:'860px', margin:'0 auto', padding:'0 40px' },
  pageTitle:  { fontFamily:'var(--font-head)', fontSize:'36px', fontWeight:'700', marginBottom:'4px' },
  pageSub:    { color:'var(--gray)', fontSize:'14px', marginBottom:'32px' },
  empty:      { textAlign:'center', padding:'80px 0' },
  shopBtn:    { padding:'12px 32px', background:'var(--primary)', color:'white', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'600', cursor:'pointer' },
  list:       { display:'flex', flexDirection:'column', gap:'20px' },
  card:       { background:'white', borderRadius:'var(--radius)', boxShadow:'var(--shadow-sm)', overflow:'hidden' },
  cardHeader: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 24px', borderBottom:'1px solid var(--light-gray)' },
  orderId:    { fontWeight:'700', fontSize:'15px', marginBottom:'2px' },
  orderDate:  { fontSize:'13px', color:'var(--gray)' },
  badge:      { padding:'5px 14px', borderRadius:'20px', fontSize:'12px', fontWeight:'600', letterSpacing:'0.5px' },
  items:      { padding:'16px 24px', display:'flex', flexDirection:'column', gap:'12px' },
  itemRow:    { display:'flex', alignItems:'center', gap:'16px' },
  itemImg:    { width:'60px', height:'60px', objectFit:'cover', borderRadius:'8px', flexShrink:0 },
  itemName:   { fontWeight:'500', fontSize:'14px', marginBottom:'2px' },
  itemQty:    { fontSize:'12px', color:'var(--gray)' },
  itemPrice:  { fontWeight:'600', fontSize:'14px', flexShrink:0 },
  cardFooter: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 24px', background:'var(--bg)', borderTop:'1px solid var(--light-gray)' },
  address:    { fontSize:'13px', color:'var(--gray)' },
  totalBox:   { textAlign:'right' },
  totalLabel: { fontSize:'12px', color:'var(--gray)', marginBottom:'2px' },
  totalAmt:   { fontFamily:'var(--font-head)', fontSize:'20px', fontWeight:'700' },
};