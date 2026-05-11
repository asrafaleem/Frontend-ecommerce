import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav style={styles.nav}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>◈</span>
          <span style={styles.logoText}>ASHKART</span>
        </Link>

        {/* Center links — only for non-admin */}
        {(!user || user.role === 'USER') && (
          <div style={styles.centerLinks}>
            <Link to="/" style={{ ...styles.navLink, ...(isActive('/') ? styles.navLinkActive : {}) }}>Shop</Link>
          </div>
        )}

        {/* Admin center links */}
        {user?.role === 'ADMIN' && (
          <div style={styles.centerLinks}>
            <Link to="/admin/products" style={{ ...styles.navLink, ...(isActive('/admin/products') ? styles.navLinkActive : {}) }}>Products</Link>
            <Link to="/admin/orders"   style={{ ...styles.navLink, ...(isActive('/admin/orders')   ? styles.navLinkActive : {}) }}>Orders</Link>
          </div>
        )}

        {/* Right side */}
        <div style={styles.rightSide}>
          {!user && (
            <>
              <Link to="/login"    style={styles.ghostBtn}>Sign In</Link>
              <Link to="/register" style={styles.solidBtn}>Join Now</Link>
            </>
          )}

          {user?.role === 'USER' && (
            <>
              <Link to="/cart" style={styles.iconBtn} title="Cart">
                <span style={styles.cartIcon}>🛍</span>
              </Link>
              <Link to="/orders" style={styles.ghostBtn}>Orders</Link>
              <div style={styles.avatar} onClick={() => setMenuOpen(!menuOpen)}>
                {user.name.charAt(0).toUpperCase()}
              </div>
            </>
          )}

          {user?.role === 'ADMIN' && (
            <>
              <div style={styles.adminBadge}>ADMIN</div>
              <div style={styles.avatar} onClick={() => setMenuOpen(!menuOpen)}>
                {user.name.charAt(0).toUpperCase()}
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Dropdown menu */}
      {menuOpen && user && (
        <div style={styles.dropdown}>
          <p style={styles.dropdownName}>{user.name}</p>
          <p style={styles.dropdownEmail}>{user.role}</p>
          <hr style={{ border:'none', borderTop:'1px solid var(--light-gray)', margin:'8px 0' }} />
          <button style={styles.dropdownBtn} onClick={handleLogout}>Sign Out</button>
        </div>
      )}

      {/* Overlay to close dropdown */}
      {menuOpen && <div style={styles.overlay} onClick={() => setMenuOpen(false)} />}
    </>
  );
}

const styles = {
  nav:           { display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 40px', height:'70px', background:'var(--white)', borderBottom:'1px solid var(--light-gray)', position:'sticky', top:0, zIndex:100, boxShadow:'var(--shadow-sm)' },
  logo:          { display:'flex', alignItems:'center', gap:'8px', textDecoration:'none' },
  logoIcon:      { fontSize:'20px', color:'var(--accent)' },
  logoText:      { fontFamily:'var(--font-head)', fontSize:'22px', fontWeight:'700', letterSpacing:'4px', color:'var(--primary)' },
  centerLinks:   { display:'flex', gap:'32px' },
  navLink:       { fontFamily:'var(--font-body)', fontSize:'13px', fontWeight:'500', letterSpacing:'1.5px', textTransform:'uppercase', color:'var(--gray)', transition:'var(--transition)', padding:'4px 0', borderBottom:'2px solid transparent' },
  navLinkActive: { color:'var(--primary)', borderBottom:'2px solid var(--accent)' },
  rightSide:     { display:'flex', alignItems:'center', gap:'16px' },
  ghostBtn:      { padding:'8px 20px', border:'1px solid var(--primary)', borderRadius:'40px', fontSize:'13px', fontWeight:'500', color:'var(--primary)', background:'transparent', cursor:'pointer', transition:'var(--transition)', letterSpacing:'0.5px' },
  solidBtn:      { padding:'8px 20px', border:'1px solid var(--primary)', borderRadius:'40px', fontSize:'13px', fontWeight:'500', color:'var(--white)', background:'var(--primary)', cursor:'pointer', transition:'var(--transition)', letterSpacing:'0.5px' },
  iconBtn:       { background:'none', border:'none', cursor:'pointer', fontSize:'20px', display:'flex', alignItems:'center' },
  cartIcon:      { fontSize:'22px' },
  avatar:        { width:'36px', height:'36px', borderRadius:'50%', background:'var(--primary)', color:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:'600', fontSize:'14px', cursor:'pointer', letterSpacing:'0' },
  adminBadge:    { padding:'4px 12px', background:'var(--accent)', color:'var(--primary)', borderRadius:'40px', fontSize:'11px', fontWeight:'600', letterSpacing:'1.5px' },
  dropdown:      { position:'fixed', top:'75px', right:'40px', background:'var(--white)', border:'1px solid var(--light-gray)', borderRadius:'var(--radius)', padding:'16px', minWidth:'180px', boxShadow:'var(--shadow-md)', zIndex:200 },
  dropdownName:  { fontWeight:'600', fontSize:'14px', marginBottom:'2px' },
  dropdownEmail: { fontSize:'12px', color:'var(--gray)', marginBottom:'8px' },
  dropdownBtn:   { width:'100%', padding:'8px', background:'var(--primary)', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontSize:'13px', fontWeight:'500' },
  overlay:       { position:'fixed', inset:0, zIndex:150 },
};