import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Checkout() {
  const [address, setAddress] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!address.trim()) { alert('Please enter a shipping address'); return; }
    setLoading(true);
    try {
      await API.post('/orders/place', { shippingAddress: address });
      setSuccess(true);
      setTimeout(() => navigate('/orders'), 3000);
    } catch {
      alert('Failed to place order. Is your cart empty?');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div style={styles.successPage}>
      <div style={styles.successBox}>
        <div style={styles.successIcon}>✓</div>
        <h2 style={styles.successTitle}>Order Confirmed!</h2>
        <p style={styles.successSub}>Thank you for your purchase. Your order has been placed successfully.</p>
        <p style={styles.redirectMsg}>Redirecting to your orders...</p>
      </div>
    </div>
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.pageTitle}>Checkout</h1>
        <p style={styles.pageSub}>Almost there! Just one more step.</p>

        <div style={styles.layout}>
          <div style={styles.formCard}>
            <h3 style={styles.sectionTitle}>Delivery Address</h3>
            <label style={styles.label}>Full Shipping Address</label>
            <textarea
              style={styles.textarea}
              rows={4}
              placeholder="Enter your complete address including street, city, state and pincode..."
              value={address}
              onChange={e => setAddress(e.target.value)}
            />
            <div style={styles.infoBox}>
              <p style={styles.infoText}>📦 Expected delivery in 3-5 business days</p>
              <p style={styles.infoText}>🔄 Easy 30-day returns</p>
              <p style={styles.infoText}>🔒 Secure & encrypted checkout</p>
            </div>
            <button
              style={{ ...styles.orderBtn, opacity: loading ? 0.7 : 1 }}
              onClick={placeOrder}
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order →'}
            </button>
            <button style={styles.backBtn} onClick={() => navigate('/cart')}>
              ← Back to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page:         { minHeight:'100vh', background:'var(--bg)', padding:'40px 0' },
  container:    { maxWidth:'600px', margin:'0 auto', padding:'0 40px' },
  pageTitle:    { fontFamily:'var(--font-head)', fontSize:'36px', fontWeight:'700', marginBottom:'4px' },
  pageSub:      { color:'var(--gray)', fontSize:'14px', marginBottom:'32px' },
  layout:       {},
  formCard:     { background:'white', borderRadius:'var(--radius)', padding:'32px', boxShadow:'var(--shadow-sm)' },
  sectionTitle: { fontFamily:'var(--font-head)', fontSize:'20px', fontWeight:'600', marginBottom:'20px' },
  label:        { display:'block', fontSize:'12px', fontWeight:'600', letterSpacing:'1px', textTransform:'uppercase', color:'var(--gray)', marginBottom:'8px' },
  textarea:     { width:'100%', padding:'14px 16px', border:'1px solid var(--light-gray)', borderRadius:'8px', fontSize:'14px', fontFamily:'var(--font-body)', resize:'vertical', outline:'none', marginBottom:'20px', boxSizing:'border-box' },
  infoBox:      { background:'var(--bg)', borderRadius:'8px', padding:'16px', marginBottom:'24px', display:'flex', flexDirection:'column', gap:'8px' },
  infoText:     { fontSize:'13px', color:'var(--gray)' },
  orderBtn:     { width:'100%', padding:'14px', background:'var(--primary)', color:'white', border:'none', borderRadius:'8px', fontSize:'15px', fontWeight:'600', cursor:'pointer', marginBottom:'12px' },
  backBtn:      { width:'100%', padding:'12px', background:'white', color:'var(--primary)', border:'1px solid var(--light-gray)', borderRadius:'8px', fontSize:'13px', cursor:'pointer' },
  successPage:  { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)' },
  successBox:   { textAlign:'center', background:'white', padding:'60px', borderRadius:'var(--radius)', boxShadow:'var(--shadow-lg)', maxWidth:'400px' },
  successIcon:  { width:'72px', height:'72px', background:'var(--success)', color:'white', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'32px', fontWeight:'700', margin:'0 auto 24px' },
  successTitle: { fontFamily:'var(--font-head)', fontSize:'28px', fontWeight:'700', marginBottom:'12px' },
  successSub:   { color:'var(--gray)', fontSize:'15px', lineHeight:'1.6', marginBottom:'16px' },
  redirectMsg:  { fontSize:'13px', color:'var(--accent)', fontWeight:'500' },
};