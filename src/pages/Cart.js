import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function Cart() {
  const [cart,     setCart]     = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [removing, setRemoving] = useState(null);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await API.get('/cart');
      setCart(res.data);
    } catch {
      alert('Please login to view cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const removeItem = async (productId) => {
    setRemoving(productId);
    try {
      await API.delete(`/cart/remove/${productId}`);
      await fetchCart();
    } catch {
      alert('Failed to remove item');
    } finally {
      setRemoving(null);
    }
  };

  const total    = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const delivery = total > 999 ? 0 : 99;

  if (loading) return <div style={styles.loading}>Loading your cart...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.pageTitle}>Shopping Bag</h1>
        <p style={styles.pageSub}>{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>

        {cart.length === 0 ? (
          <div style={styles.empty}>
            <p style={{ fontSize:'64px', marginBottom:'16px' }}>🛍</p>
            <h3 style={{ fontFamily:'var(--font-head)', fontSize:'24px', marginBottom:'8px' }}>Your bag is empty</h3>
            <p style={{ color:'var(--gray)', marginBottom:'24px' }}>Looks like you haven't added anything yet</p>
            <button style={styles.shopBtn} onClick={() => navigate('/')}>Start Shopping</button>
          </div>
        ) : (
          <div style={styles.layout}>

            {/* Cart Items */}
            <div style={styles.itemsCol}>
              {cart.map(item => (
                <div key={item.id} style={styles.row}>
                  <img
                    src={item.product.imageUrl || 'https://via.placeholder.com/100'}
                    alt={item.product.name}
                    style={styles.img}
                    onClick={() => navigate(`/products/${item.product.id}`)}
                  />
                  <div style={styles.itemInfo}>
                    <p style={styles.itemCategory}>{item.product.category?.name}</p>
                    <p style={styles.itemName}>{item.product.name}</p>
                    <p style={styles.itemQty}>Qty: {item.quantity}</p>
                  </div>
                  <div style={styles.itemRight}>
                    <p style={styles.itemPrice}>₹{(item.product.price * item.quantity).toLocaleString()}</p>
                    <p style={styles.itemUnit}>₹{item.product.price.toLocaleString()} each</p>
                    <button
                      style={styles.removeBtn}
                      onClick={() => removeItem(item.product.id)}
                      disabled={removing === item.product.id}
                    >
                      {removing === item.product.id ? 'Removing...' : 'Remove'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={styles.summary}>
              <h3 style={styles.summaryTitle}>Order Summary</h3>

              <div style={styles.summaryRow}>
                <span>Subtotal</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Delivery</span>
                <span style={{ color: delivery === 0 ? 'var(--success)' : 'inherit' }}>
                  {delivery === 0 ? 'FREE' : `₹${delivery}`}
                </span>
              </div>
              {delivery === 0 && (
                <p style={styles.freeDeliveryMsg}>🎉 You qualify for free delivery!</p>
              )}
              {delivery > 0 && (
                <p style={styles.freeDeliveryMsg}>Add ₹{(999 - total + 1).toLocaleString()} more for free delivery</p>
              )}

              <div style={styles.divider} />

              <div style={{ ...styles.summaryRow, fontWeight:'700', fontSize:'18px' }}>
                <span>Total</span>
                <span>₹{(total + delivery).toLocaleString()}</span>
              </div>

              <button style={styles.checkoutBtn} onClick={() => navigate('/checkout')}>
                Proceed to Checkout →
              </button>
              <button style={styles.continueBtn} onClick={() => navigate('/')}>
                ← Continue Shopping
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page:           { minHeight:'100vh', background:'var(--bg)', padding:'40px 0' },
  loading:        { textAlign:'center', padding:'80px', color:'var(--gray)' },
  container:      { maxWidth:'1100px', margin:'0 auto', padding:'0 40px' },
  pageTitle:      { fontFamily:'var(--font-head)', fontSize:'36px', fontWeight:'700', marginBottom:'4px' },
  pageSub:        { color:'var(--gray)', fontSize:'14px', marginBottom:'32px' },
  empty:          { textAlign:'center', padding:'80px 0' },
  shopBtn:        { padding:'12px 32px', background:'var(--primary)', color:'white', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'600', cursor:'pointer' },
  layout:         { display:'grid', gridTemplateColumns:'1fr 360px', gap:'32px', alignItems:'start' },
  itemsCol:       { display:'flex', flexDirection:'column', gap:'16px' },
  row:            { display:'flex', gap:'20px', background:'white', borderRadius:'var(--radius)', padding:'20px', boxShadow:'var(--shadow-sm)' },
  img:            { width:'100px', height:'100px', objectFit:'cover', borderRadius:'8px', cursor:'pointer', flexShrink:0 },
  itemInfo:       { flex:1 },
  itemCategory:   { fontSize:'11px', color:'var(--gray)', letterSpacing:'1px', textTransform:'uppercase', marginBottom:'4px' },
  itemName:       { fontFamily:'var(--font-head)', fontSize:'16px', fontWeight:'600', marginBottom:'6px' },
  itemQty:        { fontSize:'13px', color:'var(--gray)' },
  itemRight:      { textAlign:'right', flexShrink:0 },
  itemPrice:      { fontFamily:'var(--font-head)', fontSize:'18px', fontWeight:'700', marginBottom:'2px' },
  itemUnit:       { fontSize:'12px', color:'var(--gray)', marginBottom:'12px' },
  removeBtn:      { background:'none', border:'1px solid var(--light-gray)', color:'var(--gray)', padding:'4px 12px', borderRadius:'6px', cursor:'pointer', fontSize:'12px', transition:'var(--transition)' },
  summary:        { background:'white', borderRadius:'var(--radius)', padding:'28px', boxShadow:'var(--shadow-sm)', position:'sticky', top:'90px' },
  summaryTitle:   { fontFamily:'var(--font-head)', fontSize:'20px', fontWeight:'600', marginBottom:'20px' },
  summaryRow:     { display:'flex', justifyContent:'space-between', fontSize:'14px', marginBottom:'12px' },
  freeDeliveryMsg:{ fontSize:'12px', color:'var(--success)', marginTop:'4px', marginBottom:'4px' },
  divider:        { border:'none', borderTop:'1px solid var(--light-gray)', margin:'16px 0' },
  checkoutBtn:    { width:'100%', padding:'14px', background:'var(--primary)', color:'white', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'600', cursor:'pointer', marginBottom:'10px', marginTop:'16px' },
  continueBtn:    { width:'100%', padding:'12px', background:'white', color:'var(--primary)', border:'1px solid var(--light-gray)', borderRadius:'8px', fontSize:'13px', cursor:'pointer' },
};