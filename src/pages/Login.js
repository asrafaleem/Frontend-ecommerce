import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Login() {
  const [form,    setForm]    = useState({ email:'', password:'' });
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
      const res = await API.post('/auth/login', form);
      login(res.data);
      navigate('/');
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.leftContent}>
          <p style={styles.leftTag}>◈ LUXE STORE</p>
          <h1 style={styles.leftTitle}>Welcome<br />Back.</h1>
          <p style={styles.leftSub}>Sign in to continue your premium shopping experience.</p>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.formBox}>
          <h2 style={styles.title}>Sign In</h2>
          <p style={styles.subtitle}>Don't have an account? <Link to="/register" style={styles.link}>Create one</Link></p>

          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Email Address</label>
              <input
                style={styles.input}
                name="email"
                type="email"
                placeholder="you@example.com"
                onChange={handleChange}
                required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <input
                style={styles.input}
                name="password"
                type="password"
                placeholder="Enter your password"
                onChange={handleChange}
                required
              />
            </div>
            <button style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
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
  leftTag:     { fontSize:'12px', letterSpacing:'3px', color:'var(--accent)', marginBottom:'32px', fontFamily:'var(--font-body)' },
  leftTitle:   { fontFamily:'var(--font-head)', fontSize:'56px', fontWeight:'700', lineHeight:'1.1', marginBottom:'20px', color:'white' },
  leftSub:     { color:'#aaa', fontSize:'15px', lineHeight:'1.7' },
  right:       { flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'60px', background:'var(--bg)' },
  formBox:     { width:'100%', maxWidth:'400px' },
  title:       { fontFamily:'var(--font-head)', fontSize:'32px', fontWeight:'600', marginBottom:'8px' },
  subtitle:    { color:'var(--gray)', fontSize:'14px', marginBottom:'32px' },
  link:        { color:'var(--accent)', fontWeight:'500' },
  error:       { background:'#fdecea', border:'1px solid #f5c6cb', color:'#c0392b', padding:'12px 16px', borderRadius:'8px', fontSize:'13px', marginBottom:'20px' },
  field:       { marginBottom:'20px' },
  label:       { display:'block', fontSize:'12px', fontWeight:'600', letterSpacing:'1px', textTransform:'uppercase', color:'var(--gray)', marginBottom:'8px' },
  input:       { width:'100%', padding:'14px 16px', border:'1px solid var(--light-gray)', borderRadius:'8px', fontSize:'14px', background:'white', outline:'none', transition:'var(--transition)', fontFamily:'var(--font-body)' },
  btn:         { width:'100%', padding:'14px', background:'var(--primary)', color:'white', border:'none', borderRadius:'8px', fontSize:'15px', fontWeight:'600', cursor:'pointer', letterSpacing:'0.5px', marginTop:'8px' },
};