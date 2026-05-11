import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Products() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [search,     setSearch]     = useState('');
  const [catFilter,  setCatFilter]  = useState('');
  const [adding,     setAdding]     = useState(null);
  const { user }   = useAuth();
  const navigate   = useNavigate();

  useEffect(() => {
    API.get('/products').then(res => setProducts(res.data));
    API.get('/categories').then(res => setCategories(res.data));
  }, []);

  const addToCart = async (productId) => {
    if (!user) { navigate('/login'); return; }
    setAdding(productId);
    try {
      await API.post('/cart/add', { productId, quantity: 1 });
      setTimeout(() => setAdding(null), 1500);
    } catch {
      alert('Failed to add to cart');
      setAdding(null);
    }
  };

  const filtered = products.filter(p => {
    const matchName = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat  = catFilter ? p.category?.id === parseInt(catFilter) : true;
    return matchName && matchCat;
  });

  return (
    <div style={styles.page}>

      {/* Hero Banner */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.heroTag}>New Collection 2026</p>
          <h1 style={styles.heroTitle}>Discover Premium<br />Products</h1>
          <p style={styles.heroSub}>Curated selection of the finest products delivered to your door</p>
        </div>
      </div>

      <div style={styles.container}>

        {/* Filters */}
        <div style={styles.filterRow}>
          <div style={styles.filterLeft}>
            <p style={styles.resultCount}>{filtered.length} Products</p>
          </div>
          <div style={styles.filterRight}>
            <div style={styles.searchBox}>
              <span style={styles.searchIcon}>🔍</span>
              <input
                style={styles.searchInput}
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select
              style={styles.select}
              value={catFilter}
              onChange={e => setCatFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div style={styles.pills}>
          <button
            style={{ ...styles.pill, ...(catFilter === '' ? styles.pillActive : {}) }}
            onClick={() => setCatFilter('')}
          >All</button>
          {categories.map(c => (
            <button
              key={c.id}
              style={{ ...styles.pill, ...(catFilter === String(c.id) ? styles.pillActive : {}) }}
              onClick={() => setCatFilter(String(c.id))}
            >{c.name}</button>
          ))}
        </div>

        {/* Product Grid */}
        <div style={styles.grid}>
          {filtered.map(product => (
            <div
              key={product.id}
              style={styles.card}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {/* Image */}
              <div style={styles.imgWrap} onClick={() => navigate(`/products/${product.id}`)}>
                <img
                  src={product.imageUrl || 'https://via.placeholder.com/300'}
                  alt={product.name}
                  style={styles.img}
                />
                {product.stock === 0 && (
                  <div style={styles.outOfStockOverlay}>Out of Stock</div>
                )}
                <div style={styles.categoryPill}>{product.category?.name}</div>
              </div>

              {/* Info */}
              <div style={styles.cardBody}>
                <h3
                  style={styles.productName}
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  {product.name}
                </h3>
                <p style={styles.productDesc}>
                  {product.description?.slice(0, 60)}...
                </p>
                <div style={styles.cardFooter}>
                  <span style={styles.price}>₹{product.price.toLocaleString()}</span>

                  {user?.role !== 'ADMIN' && (
                    <button
                      style={{
                        ...styles.cartBtn,
                        background: adding === product.id ? 'var(--success)' : product.stock === 0 ? '#ccc' : 'var(--primary)',
                        cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                      }}
                      onClick={() => addToCart(product.id)}
                      disabled={product.stock === 0 || adding === product.id}
                    >
                      {adding === product.id ? '✓' : '+'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={styles.empty}>
            <p style={{ fontSize:'48px' }}>🔍</p>
            <p style={{ color:'var(--gray)', marginTop:'12px' }}>No products found</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page:              { minHeight:'100vh' },
  hero:              { background:'var(--primary)', padding:'80px 40px', textAlign:'center' },
  heroContent:       { maxWidth:'600px', margin:'0 auto' },
  heroTag:           { color:'var(--accent)', fontSize:'12px', letterSpacing:'3px', textTransform:'uppercase', marginBottom:'16px', fontFamily:'var(--font-body)' },
  heroTitle:         { fontFamily:'var(--font-head)', fontSize:'52px', fontWeight:'700', color:'white', lineHeight:'1.15', marginBottom:'16px' },
  heroSub:           { color:'#aaa', fontSize:'16px', lineHeight:'1.7' },
  container:         { maxWidth:'1300px', margin:'0 auto', padding:'40px 40px' },
  filterRow:         { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px', flexWrap:'wrap', gap:'12px' },
  filterLeft:        {},
  resultCount:       { fontSize:'14px', color:'var(--gray)', fontWeight:'500' },
  filterRight:       { display:'flex', gap:'12px', alignItems:'center' },
  searchBox:         { display:'flex', alignItems:'center', background:'white', border:'1px solid var(--light-gray)', borderRadius:'8px', padding:'0 12px', gap:'8px' },
  searchIcon:        { fontSize:'14px' },
  searchInput:       { border:'none', outline:'none', padding:'10px 0', fontSize:'14px', fontFamily:'var(--font-body)', width:'200px', background:'transparent' },
  select:            { padding:'10px 16px', border:'1px solid var(--light-gray)', borderRadius:'8px', fontSize:'14px', background:'white', fontFamily:'var(--font-body)', cursor:'pointer', outline:'none' },
  pills:             { display:'flex', gap:'8px', marginBottom:'32px', flexWrap:'wrap' },
  pill:              { padding:'8px 20px', border:'1px solid var(--light-gray)', borderRadius:'40px', fontSize:'13px', background:'white', cursor:'pointer', fontFamily:'var(--font-body)', fontWeight:'500', color:'var(--gray)', transition:'var(--transition)' },
  pillActive:        { background:'var(--primary)', color:'white', border:'1px solid var(--primary)' },
  grid:              { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:'24px' },
  card:              { background:'white', borderRadius:'var(--radius)', overflow:'hidden', boxShadow:'var(--shadow-sm)', transition:'transform 0.25s ease, box-shadow 0.25s ease', cursor:'default' },
  imgWrap:           { position:'relative', overflow:'hidden', height:'220px', cursor:'pointer' },
  img:               { width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.4s ease' },
  outOfStockOverlay: { position:'absolute', inset:0, background:'rgba(0,0,0,0.5)', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontWeight:'600', fontSize:'14px' },
  categoryPill:      { position:'absolute', top:'12px', left:'12px', background:'white', color:'var(--primary)', fontSize:'11px', fontWeight:'600', padding:'4px 10px', borderRadius:'20px', letterSpacing:'0.5px' },
  cardBody:          { padding:'16px' },
  productName:       { fontFamily:'var(--font-head)', fontSize:'16px', fontWeight:'600', marginBottom:'6px', cursor:'pointer', lineHeight:'1.3' },
  productDesc:       { fontSize:'13px', color:'var(--gray)', marginBottom:'14px', lineHeight:'1.5' },
  cardFooter:        { display:'flex', justifyContent:'space-between', alignItems:'center' },
  price:             { fontFamily:'var(--font-head)', fontSize:'18px', fontWeight:'700', color:'var(--primary)' },
  cartBtn:           { width:'36px', height:'36px', borderRadius:'50%', border:'none', color:'white', fontSize:'18px', display:'flex', alignItems:'center', justifyContent:'center', transition:'var(--transition)' },
  empty:             { textAlign:'center', padding:'80px 0' },
};