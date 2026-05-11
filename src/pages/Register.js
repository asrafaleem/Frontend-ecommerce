import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Register() {
  const [form,    setForm]    = useState({ name:'', email:'', password:'' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await API.post('/auth/register', form);
      login(res.data);
      navigate('/');
    } catch {
      setError('Registration failed. Email may already be in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.leftContent}>
          <p style={styles.leftTag}>◈ LUXE STORE</p>
          <h1 style={styles.leftTitle}>Join the<br />Club.</h1>
          <p style={styles.leftSub}>Create your account and discover a world of premium products.</p>
          <div style={styles.perks}>
            {['Free delivery on all orders', 'Exclusive member deals', 'Easy returns & refunds'].map(p => (
              <div key={p} style={styles.perk}>
                <span style={styles.perkIcon}>✓</span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.formBox}>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Already a member? <Link to="/login" style={styles.link}>Sign in</Link></p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Full Name</label>
              <input style={styles.input} name="name" placeholder="John Doe" onChange={handleChange} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Email Address</label>
              <input style={styles.input} name="email" type="email" placeholder="you@example.com" onChange={handleChange} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <input style={styles.input} name="password" type="password" placeholder="Min. 6 characters" onChange={handleChange} required />
            </div>
            <button style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page:        { display:'flex', minHeight:'100vh' },
  left:        { flex:1, background:'var(--primary)', display:'flex', alignItems:'center', justifyContent:'center', padding:'60px' },
  leftContent: { color:'white', maxWidth:'360px' },
  leftTag:     { fontSize:'12px', letterSpacing:'3px', color:'var(--accent)', marginBottom:'32px' },
  leftTitle:   { fontFamily:'var(--font-head)', fontSize:'56px', fontWeight:'700', lineHeight:'1.1', marginBottom:'20px', color:'white' },
  leftSub:     { color:'#aaa', fontSize:'15px', lineHeight:'1.7', marginBottom:'32px' },
  perks:       { display:'flex', flexDirection:'column', gap:'12px' },
  perk:        { display:'flex', alignItems:'center', gap:'12px', color:'#ccc', fontSize:'14px' },
  perkIcon:    { color:'var(--accent)', fontWeight:'bold' },
  right:       { flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'60px', background:'var(--bg)' },
  formBox:     { width:'100%', maxWidth:'400px' },
  title:       { fontFamily:'var(--font-head)', fontSize:'32px', fontWeight:'600', marginBottom:'8px' },
  subtitle:    { color:'var(--gray)', fontSize:'14px', marginBottom:'32px' },
  link:        { color:'var(--accent)', fontWeight:'500' },
  error:       { background:'#fdecea', border:'1px solid #f5c6cb', color:'#c0392b', padding:'12px 16px', borderRadius:'8px', fontSize:'13px', marginBottom:'20px' },
  field:       { marginBottom:'20px' },
  label:       { display:'block', fontSize:'12px', fontWeight:'600', letterSpacing:'1px', textTransform:'uppercase', color:'var(--gray)', marginBottom:'8px' },
  input:       { width:'100%', padding:'14px 16px', border:'1px solid var(--light-gray)', borderRadius:'8px', fontSize:'14px', background:'white', outline:'none', fontFamily:'var(--font-body)' },
  btn:         { width:'100%', padding:'14px', background:'var(--primary)', color:'white', border:'none', borderRadius:'8px', fontSize:'15px', fontWeight:'600', cursor:'pointer', marginTop:'8px' },
};