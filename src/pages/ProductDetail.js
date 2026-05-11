import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { id }                    = useParams();
  const [product, setProduct]     = useState(null);
  const [loading, setLoading]     = useState(true);
  const [added,   setAdded]       = useState(false);
  const { user }                  = useAuth();
  const navigate                  = useNavigate();

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(res => { setProduct(res.data); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, [id]);

  const addToCart = async () => {
    if (!user) { navigate('/login'); return; }
    try {
      await API.post('/cart/add', { productId: product.id, quantity: 1 });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch {
      alert('Failed to add to cart');
    }
  };

  if (loading) return <p style={{ textAlign:'center', marginTop:'60px' }}>Loading...</p>;
  if (!product) return <p style={{ textAlign:'center', marginTop:'60px' }}>Product not found.</p>;

  return (
    <div style={styles.container}>

      {/* Product Image */}
      <div style={styles.imgBox}>
        <img
          src={product.imageUrl || 'https://via.placeholder.com/400'}
          alt={product.name}
          style={styles.img}
        />
      </div>

      {/* Product Details */}
      <div style={styles.details}>
        <p style={styles.categoryTag}>{product.category?.name}</p>
        <h2 style={styles.name}>{product.name}</h2>
        <p style={styles.price}>₹{product.price.toLocaleString()}</p>
        <p style={styles.desc}>{product.description}</p>

        <div style={styles.stockRow}>
          <span style={{
            ...styles.stockBadge,
            background: product.stock > 0 ? '#e6f9ee' : '#fdecea',
            color:      product.stock > 0 ? '#1a7a3f' : '#c0392b',
          }}>
            {product.stock > 0 ? `✓ In Stock (${product.stock} left)` : '✗ Out of Stock'}
          </span>
        </div>

        {/* Hide Add to Cart for ADMIN */}
        {user?.role !== 'ADMIN' && (
          <button
            style={{
              ...styles.btn,
              background: added ? '#27ae60' : product.stock === 0 ? '#ccc' : '#e94560',
              cursor:     product.stock === 0 ? 'not-allowed' : 'pointer',
            }}
            onClick={addToCart}
            disabled={product.stock === 0}
          >
            {added ? '✓ Added to Cart!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        )}

        <button
          style={styles.backBtn}
          onClick={() => navigate('/')}
        >
          ← Back to Products
        </button>
      </div>
    </div>
  );
}

const styles = {
  container:  { display:'flex', gap:'40px', maxWidth:'900px', margin:'0 auto', flexWrap:'wrap' },
  imgBox:     { flex:'0 0 400px' },
  img:        { width:'100%', height:'400px', objectFit:'cover', borderRadius:'12px', boxShadow:'0 4px 16px rgba(0,0,0,0.15)' },
  details:    { flex:1, minWidth:'280px' },
  categoryTag:{ display:'inline-block', background:'#eef2ff', color:'#4f46e5', fontSize:'12px', padding:'4px 10px', borderRadius:'20px', marginBottom:'10px' },
  name:       { fontSize:'24px', fontWeight:'bold', margin:'0 0 12px', color:'#1a1a2e' },
  price:      { fontSize:'28px', fontWeight:'bold', color:'#e94560', margin:'0 0 16px' },
  desc:       { color:'#555', lineHeight:'1.7', fontSize:'15px', margin:'0 0 20px' },
  stockRow:   { marginBottom:'20px' },
  stockBadge: { padding:'6px 14px', borderRadius:'20px', fontSize:'13px', fontWeight:'500' },
  btn:        { width:'100%', padding:'14px', color:'white', border:'none', borderRadius:'8px', fontSize:'16px', fontWeight:'bold', marginBottom:'12px', transition:'background 0.2s' },
  backBtn:    { width:'100%', padding:'12px', background:'white', color:'#1a1a2e', border:'1px solid #ddd', borderRadius:'8px', fontSize:'14px', cursor:'pointer' },
};